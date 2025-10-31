export default function InfoPanel({ info }) {
  return (
    <aside className="panel">
      {!info ? (
        <>
          <h2>Defensa del Territorio</h2>
          <p>
            La defensa del territorio implica <strong>delimitaciones claras</strong>,
            el reconocimiento de <strong>derechos comunitarios</strong> y el cuidado
            de ecosistemas clave. Presiona el botón para ver información ambiental del
            <strong> jaguar</strong> y sus registros recientes.
          </p>
        </>
      ) : (
        <>
          <h2>Panthera onca</h2>
          {info.thumbnail && (
            <img
              src={info.thumbnail}
              alt={info.title}
              style={{
                width: 160,
                height: 160,
                borderRadius: 12,
                objectFit: 'cover',
                marginBottom: 12,
              }}
            />
          )}
          <p style={{ whiteSpace: 'pre-line' }}>{info.extract}</p>
        </>
      )}
    </aside>
  );
}
