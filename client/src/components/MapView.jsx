import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, LayerGroup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* Ajusta la vista a los puntos cuando cambian */
function FitToPoints({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points?.length) return;
    const latlngs = points.map(p => [p.lat, p.lng]);
    map.fitBounds(latlngs, { padding: [30, 30] });
  }, [points, map]);
  return null;
}

export default function MapView({ points = [] }) {
  const center = useMemo(() => [23.5, -102.5], []);
  const containerRef = useRef(null);

  return (
    <div className="map-container" ref={containerRef}>
      <MapContainer
        center={center}
        zoom={5}
        minZoom={3}
        maxZoom={18}
        scrollWheelZoom
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; OpenStreetMap'
        />

        <LayerGroup>
          {points.map((p, i) => (
            <CircleMarker
              key={p.key || i}
              center={[p.lat, p.lng]}
              radius={5}
              color="#2bd38a"
              fillColor="#2bd38a"
              fillOpacity={0.85}
              stroke={false}
            />
          ))}
        </LayerGroup>

        <FitToPoints points={points} />
      </MapContainer>
    </div>
  );
}
