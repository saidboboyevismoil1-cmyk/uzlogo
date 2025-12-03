import { useState } from 'react';
import { Shipment, ShipmentStatus } from '../types';

interface Props {
  shipments: Shipment[];
  onUpdateStatus: (shipmentId: number, status: ShipmentStatus, note?: string) => Promise<void>;
}

const STATUS_LABELS: Record<ShipmentStatus, string> = {
  pending: "Kutilmoqda",
  in_transit: "Yo'lda",
  delivered: 'Yetkazildi',
  cancelled: 'Bekor qilingan',
};

export function ShipmentList({ shipments, onUpdateStatus }: Props) {
  const [note, setNote] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleUpdate = async (shipmentId: number, status: ShipmentStatus) => {
    setUpdatingId(shipmentId);
    setError('');
    try {
      await onUpdateStatus(shipmentId, status, note || undefined);
      setNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Statusni yangilab bo\'lmadi');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Monitoring</p>
          <h2>Faol jo'natmalar</h2>
        </div>
        <span className="pill">{shipments.length} ta</span>
      </div>

      <div className="field">
        <span>Izoh (har qanday holat uchun)</span>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Masalan: Bojxona tekshiruvi"
        />
      </div>

      <div className="list">
        {shipments.map((shipment) => (
          <div className="list-item" key={shipment.id}>
            <div>
              <p className="eyebrow">{shipment.reference}</p>
              <h3>
                {shipment.origin} → {shipment.destination}
              </h3>
              <p className="muted">Holat: {STATUS_LABELS[shipment.status]}</p>
              {shipment.eta && <p className="muted">Yetib borish: {shipment.eta}</p>}
            </div>
            <div className="chip-row">
              {(['pending', 'in_transit', 'delivered', 'cancelled'] as ShipmentStatus[]).map(
                (status) => (
                  <button
                    key={status}
                    className={`chip ${shipment.status === status ? 'active' : ''}`}
                    onClick={() => handleUpdate(shipment.id, status)}
                    disabled={updatingId === shipment.id}
                  >
                    {STATUS_LABELS[status]}
                  </button>
                ),
              )}
            </div>
          </div>
        ))}
        {shipments.length === 0 && <p className="muted">Jo'natma topilmadi.</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </section>
  );
}
