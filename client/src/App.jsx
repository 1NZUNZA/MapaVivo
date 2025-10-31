import { useState } from 'react';
import InfoPanel from './components/InfoPanel';
import HeroButton from './components/HeroButton';
import MapView from './components/MapView';
import './styles.css';

const API_BASE = 'http://localhost:3001';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState(null);
  const [points, setPoints] = useState([]);

  const handleClick = async () => {
    setLoading(true);
    try {
      // Llenamos la tarjeta sin depender del backend
      setInfo({
        title: 'Panthera onca',
        extract:
          'El jaguar es el felino más grande de América y un depredador tope clave. ' +
          'Habita selvas y bosques tropicales; su conservación requiere corredores biológicos.',
        thumbnail: null,
      });

      // Pedimos puntos reales a tu API (GBIF)
      const r = await fetch(
        `${API_BASE}/api/gbif?speciesKey=5219426&country=MX&limit=200&years=2015,2025`
      );
      const j = await r.json();
      if (j.ok) setPoints(j.data);
      else console.error('GBIF error:', j);
    } catch (err) {
      console.error('Fallo al cargar datos:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <InfoPanel info={info} />
      <main className="main">
        {info && <MapView points={points} />}
        {!info && <HeroButton onClick={handleClick} loading={loading} />}
      </main>
    </div>
  );
}
