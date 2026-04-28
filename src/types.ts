export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface Incident {
  id: string;
  type: string;
  location: string;
  severity: Severity;
  status: 'active' | 'resolved' | 'monitoring';
  timestamp: string;
  description: string;
  responders: string[];
}

export interface Shipment {
  id: string;
  origin: string;
  destination: string;
  status: 'in-transit' | 'delayed' | 'delivered' | 'processing';
  eta: string;
  riskScore: number;
  carrier: string;
  coordinates: { lat: number; lng: number };
  lastUpdate: string;
}

export interface RiskAlert {
  id: string;
  shipmentId?: string;
  type: string;
  message: string;
  severity: Severity;
  timestamp: string;
}

export interface SystemState {
  incidents: Incident[];
  shipments: Shipment[];
  alerts: RiskAlert[];
  isSimulationRunning: boolean;
}
