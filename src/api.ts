import { Activity, Shipment, ShipmentPayload, ShipmentStatus } from './types';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Server error');
  }
  return response.json();
}

export async function fetchShipments(): Promise<Shipment[]> {
  const res = await fetch(`${API_BASE}/shipments`);
  return handleResponse<Shipment[]>(res);
}

export async function fetchActivities(): Promise<Activity[]> {
  const res = await fetch(`${API_BASE}/activities`);
  return handleResponse<Activity[]>(res);
}

export async function createShipment(payload: ShipmentPayload): Promise<Shipment> {
  const res = await fetch(`${API_BASE}/shipments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse<Shipment>(res);
}

export async function updateShipmentStatus(
  shipmentId: number,
  status: ShipmentStatus,
  note?: string,
): Promise<Shipment> {
  const res = await fetch(`${API_BASE}/shipments/${shipmentId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, note }),
  });
  return handleResponse<Shipment>(res);
}
