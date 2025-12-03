import { Shipment } from '../types';

interface Props {
  shipments: Shipment[];
}

export function StatsCards({ shipments }: Props) {
  const delivered = shipments.filter((s) => s.status === 'delivered').length;
  const inTransit = shipments.filter((s) => s.status === 'in_transit').length;
  const pending = shipments.filter((s) => s.status === 'pending').length;

  const cards = [
    { label: 'Yetkazilgan', value: delivered, tone: 'success' },
    { label: "Yo'ldagi", value: inTransit, tone: 'info' },
    { label: 'Kutilmoqda', value: pending, tone: 'warning' },
  ];

  return (
    <div className="grid stats">
      {cards.map((card) => (
        <div key={card.label} className={`card stat ${card.tone}`}>
          <p className="eyebrow">{card.label}</p>
          <h2>{card.value}</h2>
          <p className="muted">So'nggi yangilangan holatlar.</p>
        </div>
      ))}
    </div>
  );
}
