import { get, run } from './db.js';

async function migrate() {
  await run(`
    CREATE TABLE IF NOT EXISTS shipments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL,
      origin TEXT NOT NULL,
      destination TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      eta TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT
    );
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shipment_id INTEGER NOT NULL,
      status TEXT NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (shipment_id) REFERENCES shipments(id)
    );
  `);

  const existingCount = await get('SELECT COUNT(*) as count FROM shipments;');

  if (!existingCount?.count) {
    const seeds = [
      {
        reference: 'UZ-2024-001',
        origin: 'Toshkent',
        destination: 'Samarqand',
        status: 'in_transit',
        note: "Yo'lda: bekatga chiqdi",
      },
      {
        reference: 'UZ-2024-002',
        origin: 'Andijon',
        destination: 'Buxoro',
        status: 'pending',
        note: 'Yuborish rejalashtirilmoqda',
      },
    ];

    for (const seed of seeds) {
      const { id } = await run(
        `INSERT INTO shipments (reference, origin, destination, status) VALUES (?, ?, ?, ?);`,
        [seed.reference, seed.origin, seed.destination, seed.status],
      );
      await run(`INSERT INTO activities (shipment_id, status, note) VALUES (?, ?, ?);`, [
        id,
        seed.status,
        seed.note,
      ]);
    }
  } else {
    console.log('Existing data found, seed step skipped.');
  }

  console.log('Migration completed.');
}

migrate().catch((err) => {
  console.error('Migration failed', err);
  process.exit(1);
});
