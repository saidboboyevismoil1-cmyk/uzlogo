import { useEffect, useMemo, useState } from 'react';
import { Activity, Shipment, ShipmentPayload, ShipmentStatus } from './types';
import {
  createShipment,
  fetchActivities,
  fetchShipments,
  updateShipmentStatus,
} from './api';
import { ShipmentForm } from './components/ShipmentForm';
import { ShipmentList } from './components/ShipmentList';
import { ActivityFeed } from './components/ActivityFeed';
import { StatsCards } from './components/StatsCards';

function groupByStatus(shipments: Shipment[]) {
  return shipments.reduce(
    (acc, shipment) => {
      acc[shipment.status] = (acc[shipment.status] ?? 0) + 1;
      return acc;
    },
    { pending: 0, in_transit: 0, delivered: 0, cancelled: 0 } as Record<ShipmentStatus, number>,
  );
}

function App() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [shipmentData, activityData] = await Promise.all([
        fetchShipments(),
        fetchActivities(),
      ]);
      setShipments(shipmentData);
      setActivities(activityData);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Server bilan aloqa yo\'q');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (payload: ShipmentPayload) => {
    const created = await createShipment(payload);
    setShipments((prev) => [created, ...prev]);
    const newActivity: Activity = {
      id: Date.now(),
      shipment_id: created.id,
      status: created.status,
      note: "Yangi jo'natma yaratildi",
      created_at: created.created_at,
      reference: created.reference,
    };
    setActivities((prev) => [newActivity, ...prev]);
  };

  const handleUpdateStatus = async (
    shipmentId: number,
    status: ShipmentStatus,
    note?: string,
  ) => {
    const updated = await updateShipmentStatus(shipmentId, status, note);
    setShipments((prev) => prev.map((item) => (item.id === shipmentId ? updated : item)));
    await loadData();
  };

  const statusBreakdown = useMemo(() => groupByStatus(shipments), [shipments]);

  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Logistik Uz</p>
          <h1>Jo'natma monitoringi va boshqaruvi</h1>
          <p className="muted">
            Real vaqt rejimida jo'natmalarni kuzatib boring, marshrutlar va holatlarni yangilang,
            hamda mijozlarga yetkazib berish jarayonini shaffof qiling.
          </p>
        </div>
        <div className="hero-meta">
          <div>
            <p className="eyebrow">Faol jo'natmalar</p>
            <h2>{shipments.length}</h2>
          </div>
          <div>
            <p className="eyebrow">Jarayondagi</p>
            <h2>{statusBreakdown.in_transit}</h2>
          </div>
          <div>
            <p className="eyebrow">Yetkazilgan</p>
            <h2>{statusBreakdown.delivered}</h2>
          </div>
        </div>
      </header>

      {error && <div className="banner error">{error}</div>}
      {loading && <div className="banner">Ma'lumotlar yuklanmoqda...</div>}

      <StatsCards shipments={shipments} />

      <div className="grid layout">
        <ShipmentForm onSubmit={handleCreate} />
        <ShipmentList shipments={shipments} onUpdateStatus={handleUpdateStatus} />
      </div>

      <ActivityFeed activities={activities} />
    </main>
  );
}

export default App;
