import { useWatchlist } from "../context/WatchlistContext";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const { watchlist, setWatchlist } = useWatchlist();

  const isAdded = watchlist.some((m) => m.id === movie.id);

  const toggleWatchlist = () => {
    if (isAdded) {
      setWatchlist(watchlist.filter((m) => m.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  return (
    <Link 
      to={`/movie/${movie.id}`}
      style={{ 
        textDecoration: 'none',
        color: 'inherit'
      }}
    >
      <div className="movie-card">
        {movie.poster ? (
          <img src={movie.poster} alt={movie.title} className="movie-poster" />
        ) : (
          <div className="no-poster">No Image</div>
        )}

        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating?.toFixed(1)}</p>

        <button 
          className="add-btn" 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWatchlist();
          }}
        >
          {isAdded ? "✓ In Watchlist" : "+ Watchlist"}
        </button>
      </div>
    </Link>
  );
}