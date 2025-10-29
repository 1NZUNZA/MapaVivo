// client/src/App.jsx
import { useEffect, useState } from 'react';
import HeroButton from './components/HeroButton';
import InfoPanel from './components/InfoPanel';
import SpeciesCard from './components/SpeciesCard';
import MapView from './components/MapView';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

// Puntos demo: luego puedes remplazarlos con datos reales del backend / GBIF
const SAMPLE_POINTS = [
  { lat: 19.4326, lng: -99.1332 }, // CDMX
  { lat: 21.1619, lng: -86.8515 }, // Cancún
  { lat: 17.0605, lng: -96.7253 }, // Oaxaca
  { lat: 16.7536, lng: -93.1157 }, // Chiapas
  { lat: 20.9674, lng: -89.5926 }, // Mérida
];

export default function App() {
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState(null);
  const [areas, setAreas] = useState([]);
  const [points, setPoints] = useState([]); // puntos para el mapa

  // Carga ANPs al iniciar
  useEffect(() => {
    fetch(`${API_BASE}/api/protected-areas`)
      .then(r => r.json())
      .then(j => j.ok && setAreas(j.data))
      .catch(() => {});
  }, []);

  // Click del botón central: pide especie y muestra mapa con puntos
  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/species-info?name=jaguar`);
      const j = await res.json();
      if (j.ok) {
        setInfo(j.data);
        // por ahora carga puntos de ejemplo; aquí puedes setear puntos reales
        setPoints(SAMPLE_POINTS);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <InfoPanel areas={areas} />

      <main className="main">
        {/* Mapa: ocupa el área principal; se muestra tras cargar info */}
        {info && <MapView points={points} />}

        {/* Contenido encima del mapa */}
        {!info && <HeroButton onClick={handleClick} loading={loading} />}
        {info && <SpeciesCard info={info} />}
      </main>
    </div>
  );
}
