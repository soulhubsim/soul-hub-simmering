import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// U-Bahn Zippererstraße (U3) – Simmeringer Hauptstraße 47–49
const STATION = [48.1796, 16.4114];
// Soul Hub – Simmeringer Hauptstraße 56/6 (kurzer Fußweg südlich der Station)
const SOULHUB = [48.1790, 16.4117];

const makeIcon = (bg, inner) =>
  L.divIcon({
    className: "soulhub-marker",
    html: `<div style="width:30px;height:30px;border-radius:9999px;background:${bg};border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;font-family:Inter,system-ui,sans-serif;">${inner}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

const stationIcon = makeIcon("#f59e0b", "U3");
const hubIcon = makeIcon("hsl(88 42% 42%)", "★");

export default function RouteMap() {
  return (
    <MapContainer
      center={[48.1793, 16.41155]}
      zoom={18}
      scrollWheelZoom={false}
      className="h-full w-full"
      style={{ background: "#e5e7eb" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap-Mitwirkende'
      />
      <Polyline
        positions={[STATION, SOULHUB]}
        pathOptions={{
          color: "hsl(88 42% 42%)",
          weight: 6,
          opacity: 0.9,
          dashArray: "10 8",
        }}
      />
      <Marker position={STATION} icon={stationIcon}>
        <Popup>U-Bahn Zippererstraße (U3)</Popup>
      </Marker>
      <Marker position={SOULHUB} icon={hubIcon}>
        <Popup>Soul Hub Simmering</Popup>
      </Marker>
    </MapContainer>
  );
}