"use client";
import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icons
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Truck marker (teal for active)
function createTruckIcon(color: string) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:36px; height:36px; 
      background:${color}; 
      border-radius:50% 50% 50% 0; 
      transform:rotate(-45deg); 
      border:3px solid white; 
      box-shadow:0 3px 10px rgba(0,0,0,0.4);
      display:flex; align-items:center; justify-content:center;">
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

// Simulated live vehicles across EAC countries
const initialVehicles = [
  { id: 'KIG-001', lat: -1.944, lng: 30.062, status: 'In Transit', driver: 'Jean Mutoni', cargo: 'Electronics', city: 'Kigali, Rwanda' },
  { id: 'KIG-002', lat: -1.932, lng: 30.051, status: 'Idle', driver: 'Alice Uwase', cargo: 'Textiles', city: 'Kigali, Rwanda' },
  { id: 'GAT-001', lat: -1.338, lng: 29.754, status: 'At Border', driver: 'Peter Kagabo', cargo: 'Agricultural', city: 'Gatuna Border' },
  { id: 'NRB-001', lat: -1.286, lng: 36.817, status: 'In Transit', driver: 'David Ochieng', cargo: 'Machinery', city: 'Nairobi, Kenya' },
  { id: 'KMP-001', lat: 0.316, lng: 32.582, status: 'In Transit', driver: 'James Okello', cargo: 'Food Produce', city: 'Kampala, Uganda' },
  { id: 'DAR-001', lat: -6.792, lng: 39.209, status: 'Idle', driver: 'Amina Hassan', cargo: 'Building Materials', city: 'Dar es Salaam, Tanzania' },
];

// Geofence zones across EAC
const geofences = [
  { center: [-1.944, 30.062] as [number, number], radius: 3000, name: 'Kigali Hub', color: '#14b8a6' },
  { center: [-1.338, 29.754] as [number, number], radius: 2000, name: 'Gatuna Border', color: '#facc15' },
  { center: [0.316, 32.582] as [number, number], radius: 4000, name: 'Kampala Depot', color: '#fb923c' },
];

const statusColors: Record<string, string> = {
  'In Transit': '#14b8a6',
  'Idle': '#64748b',
  'At Border': '#facc15',
};

// Animated marker mover
function LiveVehicles({ vehicles }: { vehicles: typeof initialVehicles }) {
  return (
    <>
      {vehicles.map((v) => (
        <Marker key={v.id} position={[v.lat, v.lng]} icon={createTruckIcon(statusColors[v.status] || '#14b8a6')}>
          <Popup>
            <div style={{ fontFamily: 'system-ui', minWidth: '180px' }}>
              <div style={{ fontWeight: 'bold', color: '#14b8a6', fontSize: '14px', marginBottom: '6px' }}>{v.id}</div>
              <div style={{ color: '#334155', fontSize: '12px', lineHeight: '1.8' }}>
                <div>👤 {v.driver}</div>
                <div>📦 {v.cargo}</div>
                <div>📍 {v.city}</div>
                <div style={{ 
                  display: 'inline-block', marginTop: '6px',
                  background: v.status === 'In Transit' ? '#ccfbf1' : v.status === 'At Border' ? '#fef9c3' : '#f1f5f9',
                  color: v.status === 'In Transit' ? '#0f766e' : v.status === 'At Border' ? '#854d0e' : '#475569',
                  padding: '2px 8px', borderRadius: '999px', fontWeight: '600', fontSize: '11px'
                }}>
                  {v.status}
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export default function MapComponent() {
  const kigaliCenter: [number, number] = [-1.9403, 30.0588];
  const [vehicles, setVehicles] = useState(initialVehicles);

  // Simulate real-time movement every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prev => prev.map(v => {
        if (v.status !== 'In Transit') return v;
        return {
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.002,
          lng: v.lng + (Math.random() - 0.5) * 0.002,
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={kigaliCenter}
      zoom={6}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
    >
      {/* FREE OpenStreetMap tiles — no API key needed */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Geofence Zones */}
      {geofences.map((g, i) => (
        <Circle
          key={i}
          center={g.center}
          radius={g.radius}
          pathOptions={{ color: g.color, fillColor: g.color, fillOpacity: 0.08, weight: 2, dashArray: '6 4' }}
        >
          <Popup>
            <strong style={{ color: g.color }}>{g.name}</strong>
            <br /><span style={{ fontSize: '12px', color: '#64748b' }}>Active Geofence Zone</span>
          </Popup>
        </Circle>
      ))}

      {/* Live Vehicle Markers */}
      <LiveVehicles vehicles={vehicles} />
    </MapContainer>
  );
}
