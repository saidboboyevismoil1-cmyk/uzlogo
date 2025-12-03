export type ShipmentStatus = 'pending' | 'in_transit' | 'delivered' | 'cancelled';

export interface Shipment {
  id: number;
  reference: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  eta?: string;
  created_at: string;
  updated_at?: string;
}

export interface Activity {
  id: number;
  shipment_id: number;
  status: ShipmentStatus;
  note: string;
  created_at: string;
  reference?: string;
}

export interface ShipmentPayload {
  reference: string;
  origin: string;
  destination: string;
  eta?: string;
}
