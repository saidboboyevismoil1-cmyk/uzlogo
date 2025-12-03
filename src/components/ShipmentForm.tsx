import { FormEvent, useState } from 'react';
import { ShipmentPayload } from '../types';

interface Props {
  onSubmit: (payload: ShipmentPayload) => Promise<void>;
}

export function ShipmentForm({ onSubmit }: Props) {
  const [form, setForm] = useState<ShipmentPayload>({
    reference: '',
    origin: '',
    destination: '',
    eta: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof ShipmentPayload) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm({ reference: '', origin: '', destination: '', eta: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create shipment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Yangi partiya</p>
          <h2>Jo'natma qo'shish</h2>
        </div>
        <span className="pill">Real-time</span>
      </div>
      <form className="grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Reference</span>
          <input
            required
            value={form.reference}
            onChange={handleChange('reference')}
            placeholder="UZ-2024-001"
          />
        </label>
        <label className="field">
          <span>Jo'natish manzili</span>
          <input
            required
            value={form.origin}
            onChange={handleChange('origin')}
            placeholder="Toshkent"
          />
        </label>
        <label className="field">
          <span>Qabul qilish manzili</span>
          <input
            required
            value={form.destination}
            onChange={handleChange('destination')}
            placeholder="Samarqand"
          />
        </label>
        <label className="field">
          <span>Yetib borish sanasi (ixtiyoriy)</span>
          <input
            type="date"
            value={form.eta}
            onChange={handleChange('eta')}
          />
        </label>
        <div className="actions">
          <button className="primary" type="submit" disabled={submitting}>
            {submitting ? "Yaratilmoqda..." : "Jo'natma yaratish"}
          </button>
          {error && <p className="error">{error}</p>}
        </div>
      </form>
    </section>
  );
}
