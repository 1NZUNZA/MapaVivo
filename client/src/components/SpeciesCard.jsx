export default function SpeciesCard({ info }) {
  if (!info) return null;
  return (
    <div className="card">
      <header>
        {info.thumbnail && <img src={info.thumbnail} alt={info.title} />}
        <div>
          <h3>{info.title}</h3>
          {info.content_urls && (
            <a className="link" href={info.content_urls} target="_blank" rel="noreferrer">
              Ver en Wikipedia
            </a>
          )}
        </div>
      </header>
      <p style={{ marginTop: 12 }}>{info.extract}</p>
    </div>
  );
}
