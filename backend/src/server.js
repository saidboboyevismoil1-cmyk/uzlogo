import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { all, get, run } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const normalizeShipment = (row) => ({
  ...row,
  eta: row.eta ?? undefined,
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/shipments', async (_req, res) => {
  try {
    const shipments = await all(
      `SELECT s.*, (
        SELECT created_at FROM activities a
        WHERE a.shipment_id = s.id
        ORDER BY a.created_at DESC
        LIMIT 1
      ) AS updated_at
      FROM shipments s
      ORDER BY s.created_at DESC;`,
    );
    res.json(shipments.map(normalizeShipment));
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to fetch shipments');
  }
});

app.post('/api/shipments', async (req, res) => {
  const { reference, origin, destination, eta } = req.body;
  if (!reference || !origin || !destination) {
    return res.status(400).send('reference, origin, destination talab qilinadi');
  }
  try {
    const { id } = await run(
      `INSERT INTO shipments (reference, origin, destination, eta, status) VALUES (?, ?, ?, ?, 'pending');`,
      [reference, origin, destination, eta ?? null],
    );
    await run(`INSERT INTO activities (shipment_id, status, note) VALUES (?, 'pending', 'Yaratildi');`, [
      id,
    ]);
    const created = await get(`SELECT * FROM shipments WHERE id = ?;`, [id]);
    res.status(201).json(normalizeShipment(created));
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to create shipment');
  }
});

app.patch('/api/shipments/:id/status', async (req, res) => {
  const { status, note } = req.body;
  const id = Number(req.params.id);
  if (!['pending', 'in_transit', 'delivered', 'cancelled'].includes(status)) {
    return res.status(400).send('Yaroqsiz status');
  }
  try {
    await run(`UPDATE shipments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?;`, [
      status,
      id,
    ]);
    await run(`INSERT INTO activities (shipment_id, status, note) VALUES (?, ?, ?);`, [
      id,
      status,
      note ?? null,
    ]);
    const updated = await get(`SELECT * FROM shipments WHERE id = ?;`, [id]);
    if (!updated) return res.status(404).send('Topilmadi');
    res.json(normalizeShipment(updated));
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to update status');
  }
});

app.get('/api/activities', async (_req, res) => {
  try {
    const activities = await all(
      `SELECT a.*, s.reference FROM activities a
      JOIN shipments s ON s.id = a.shipment_id
      ORDER BY a.created_at DESC
      LIMIT 20;`,
    );
    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to fetch activities');
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
