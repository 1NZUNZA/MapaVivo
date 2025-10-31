import { useEffect, useState } from 'react';
import InfoPanel from './components/InfoPanel';
import HeroButton from './components/HeroButton';
import MapView from './components/MapView';
import './styles.css';

const API_BASE = 'http://localhost:3001';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState(null);
  const [points, setPoints] = useState([]);

  useEffect(() => {}, []);

  const handleClick = async () => {
    setLoading(true);
    try {
      const s = await fetch(`${API_BASE}/api/species-info?name=jaguar`);
      const sj = await s.json();
      if (sj.ok) setInfo(sj.data);

      const p = await fetch(`${API_BASE}/api/gbif?speciesKey=5219426&country=MX&limit=200&years=2015,2025`);
      const pj = await p.json();
      if (pj.ok) setPoints(pj.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Panel izquierdo ahora muestra la info del jaguar */}
      <InfoPanel info={info} />

      {/* Área principal: solo mapa y botón inicial */}
      <main className="main">
        {info && <MapView points={points} />}
        {!info && <HeroButton onClick={handleClick} loading={loading} />}
      </main>
    </div>
  );
}
