export default function HeroButton({ onClick, loading }) {
  return (
    <button className="hero-btn" onClick={onClick} disabled={loading}>
      {loading ? 'Cargando…' : 'Ver información ambiental'}
    </button>
  );
}
