export default function castcard({ actor }) {
  const img = actor.profile_path
    ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
    : "https://via.placeholder.com/200x300?text=No+Image";

  return (
    <div className="cast-card">
      <img src={img} alt={actor.name} />
      <p className="cast-name">{actor.name}</p>
    </div>
  );
}