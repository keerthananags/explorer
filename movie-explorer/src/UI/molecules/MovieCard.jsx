import React, { useState } from "react";

const MovieCard = React.memo(({ movie, onAdd }) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAdd = () => {
    onAdd(movie);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div 
      className="movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: isHovered 
          ? '0 20px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(102, 126, 234, 0.1)'
          : '0 10px 25px rgba(0,0,0,0.1)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
        position: 'relative',
        border: isHovered ? '2px solid transparent' : '2px solid transparent',
        borderImage: isHovered 
          ? 'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c) 1'
          : 'none'
      }}
    >
      {isHovered && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))',
          pointerEvents: 'none',
          zIndex: 1
        }} />
      )}
      
      <div style={{ height: '320px', overflow: 'hidden', position: 'relative' }}>
        <img 
          src={movie.poster} 
          alt={movie.title}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)'
          }}
        />
        
        {movie.rating && (
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'linear-gradient(135deg, #ffa500, #ff6b35)',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(255, 165, 0, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            ⭐ {movie.rating}
          </div>
        )}
        
        {movie.year && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(10px)',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '500'
          }}>
            📅 {movie.year}
          </div>
        )}
      </div>
      
      <div style={{ 
        padding: '20px',
        background: 'linear-gradient(180deg, #ffffff, #fafbfc)'
      }}>
        <h3 style={{ 
          margin: '0 0 12px 0', 
          fontSize: '18px', 
          fontWeight: '700',
          color: '#1a1a2e',
          lineHeight: '1.4',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {movie.title}
        </h3>
        
        <button 
          onClick={handleAdd}
          disabled={isAdded}
          style={{
            width: '100%',
            padding: '14px 20px',
            background: isAdded 
              ? 'linear-gradient(135deg, #10b981, #059669)'
              : isHovered 
                ? 'linear-gradient(135deg, #764ba2, #667eea)'
                : 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: isAdded ? 'default' : 'pointer',
            fontSize: '15px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: isAdded 
              ? '0 4px 15px rgba(16, 185, 129, 0.3)'
              : '0 4px 15px rgba(102, 126, 234, 0.3)',
            transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {isAdded ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              ✓ Added to Watchlist
            </span>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              ➕ Add to Watchlist
            </span>
          )}
        </button>
      </div>
    </div>
  );
});

export default MovieCard;