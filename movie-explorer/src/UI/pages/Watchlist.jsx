import { Link } from "react-router-dom";
import { useWatchlist } from "../../context/WatchlistContext.jsx";
import MovieCard from "../../components/MovieCard.jsx";

export default function Watchlist() {
  const { watchlist } = useWatchlist();

  return (
    <div className="watchlist-page" style={{ padding: '20px' }}>
      {/* Home button at the top */}
      <div style={{ marginBottom: '20px' }}>
        <Link 
          to="/" 
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: '#f97316',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'background-color 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.background = '#ea580c'}
          onMouseOut={(e) => e.target.style.background = '#f97316'}
        >
          ⬅ Back to Home
        </Link>
      </div>

      <h2 style={{ marginBottom: '20px', fontSize: '24px' }}>Your Watchlist</h2>

      {watchlist.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          color: '#9ca3af'
        }}>
          <p style={{ fontSize: '18px', marginBottom: '8px' }}>No movies added yet.</p>
          <p style={{ fontSize: '14px' }}>Start adding movies to build your watchlist!</p>
        </div>
      ) : (
        <div className="movie-grid">
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}