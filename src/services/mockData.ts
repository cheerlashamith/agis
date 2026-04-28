import { Incident, Shipment, RiskAlert } from "../types";

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "INC-001",
    type: "fire_alarm",
    location: "north_wing_floor_4",
    severity: "high",
    status: "active",
    timestamp: new Date(Date.now() - 120000).toISOString(),
    description: "smoke_detected",
    responders: ["Fire Marshal", "Security Team Alpha"]
  },
  {
    id: "INC-002",
    type: "medical",
    location: "poolside",
    severity: "medium",
    status: "active",
    timestamp: new Date(Date.now() - 300000).toISOString(),
    description: "heatstroke",
    responders: ["On-site Nurse"]
  }
];

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: "SHP-7721",
    origin: "singapore",
    destination: "rotterdam",
    status: "in-transit",
    eta: "2026-05-12",
    riskScore: 12,
    carrier: "Maersk Line",
    coordinates: { lat: 1.2902, lng: 103.8519 },
    lastUpdate: "1 hour ago"
  },
  {
    id: "SHP-9902",
    origin: "shanghai",
    destination: "los_angeles",
    status: "delayed",
    eta: "2026-05-15",
    riskScore: 88,
    carrier: "MSC",
    coordinates: { lat: 31.2304, lng: 121.4737 },
    lastUpdate: "34 mins ago"
  },
  {
    id: "SHP-4451",
    origin: "dubai",
    destination: "london",
    status: "in-transit",
    eta: "2026-05-08",
    riskScore: 45,
    carrier: "DB Schenker",
    coordinates: { lat: 25.2048, lng: 55.2708 },
    lastUpdate: "2 hours ago"
  }
];

export const MOCK_ALERTS: RiskAlert[] = [
  {
    id: "ALT-001",
    shipmentId: "SHP-9902",
    type: "weather",
    message: "typhoon",
    severity: "high",
    timestamp: new Date().toISOString()
  }
];
