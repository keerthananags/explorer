import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "../../api/movieapi.js";
import { useWatchlist } from "../../context/WatchlistContext.jsx";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, watchlist } = useWatchlist();

  const { data, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id),
  });

  if (isLoading) return <h2>Loading...</h2>;

  const trailer = data.videos.results.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );

  const isInWatchlist = watchlist.some((m) => m.id === data.id);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'black', 
      color: 'white',
      padding: '20px'
    }}>
      {/* HERO */}
      <div
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${data.backdrop_path})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px',
          borderRadius: '12px',
          marginBottom: '30px',
          position: 'relative'
        }}
      >
        <div style={{
          background: 'rgba(0,0,0,0.7)',
          padding: '40px',
          borderRadius: '12px',
          height: '100%'
        }}>
          <h1 style={{ 
            fontSize: '48px', 
            marginBottom: '20px',
            fontWeight: 'bold',
            color: 'white'
          }}>
            {data.title}
          </h1>
          <p style={{ 
            fontSize: '18px', 
            lineHeight: '1.6',
            marginBottom: '30px',
            color: '#d1d5db',
            maxWidth: '800px'
          }}>
            {data.overview}
          </p>

          <button
            style={{
              background: isInWatchlist ? '#dc2626' : '#f97316',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onClick={() =>
              isInWatchlist
                ? removeFromWatchlist(data.id)
                : addToWatchlist(data)
            }
          >
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </div>

      {/* TRAILER */}
      {trailer && (
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>🎬 Trailer</h2>
          <iframe
            width="100%"
            height="450"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Trailer"
            allowFullScreen
            style={{ borderRadius: '12px' }}
          />
        </div>
      )}

      {/* DETAILS */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Movie Details</h2>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '16px' }}><strong>⭐ Rating:</strong> {data.vote_average}/10</p>
          <p style={{ fontSize: '16px' }}><strong>📅 Release:</strong> {data.release_date}</p>
          <p style={{ fontSize: '16px' }}><strong>⏱ Runtime:</strong> {data.runtime} mins</p>
        </div>
      </div>

      {/* CAST */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Top Cast</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '20px'
        }}>
          {data.credits.cast.slice(0, 10).map((actor) => (
            <div key={actor.id} style={{ textAlign: 'center' }}>
              <img
                src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                alt={actor.name}
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginBottom: '10px'
                }}
              />
              <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{actor.name}</p>
              <p style={{ fontSize: '12px', color: '#9ca3af' }}>{actor.character}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        style={{
          background: '#f97316',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease'
        }}
        onClick={() => navigate("/")}
      >
        ⬅ Back Home
      </button>
    </div>
  );
}