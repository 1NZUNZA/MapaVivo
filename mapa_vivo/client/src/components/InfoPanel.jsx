export default function InfoPanel({ areas = [] }) {
  return (
    <aside className="panel">
      <h2>Defensa del Territorio</h2>
      <p>
        La defensa del territorio implica <strong>delimitaciones claras</strong>,
        el reconocimiento de <strong>derechos comunitarios</strong> y la existencia
        de <strong>Áreas Naturales Protegidas</strong> (ANP) que resguardan ecosistemas clave.
      </p>

      <h3>Áreas Naturales Protegidas (ejemplos)</h3>
      <ul className="list">
        {areas.map(a => (
          <li key={a.id}>
            <div className="badge">{a.categoria}</div>
            <div><strong>{a.nombre}</strong> — {a.estado} · {a.superficie_km2} km²</div>
          </li>
        ))}
      </ul>
      
    </aside>
  );
}
