import { Activity } from '../types';

interface Props {
  activities: Activity[];
}

export function ActivityFeed({ activities }: Props) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Status log</p>
          <h2>Faoliyat lenti</h2>
        </div>
        <span className="pill">So'nggi {activities.length}</span>
      </div>
      <ul className="timeline">
        {activities.map((activity) => (
          <li key={activity.id}>
            <div className="dot" />
            <div>
              <p className="eyebrow">{activity.reference ?? `ID ${activity.shipment_id}`}</p>
              <p className="muted">{activity.note || activity.status}</p>
              <small className="muted">
                {new Date(activity.created_at).toLocaleString('uz-UZ')}
              </small>
            </div>
          </li>
        ))}
        {activities.length === 0 && <p className="muted">Faoliyat hali yo'q.</p>}
      </ul>
    </section>
  );
}
