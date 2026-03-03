import React, { useState } from "react";

const SearchBar = React.memo(({ value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={{ position: 'relative', marginBottom: '10px' }}>
      <input
        className="movie-search-input"
        placeholder="🔍 Search for amazing movies..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          width: "100%",
          padding: '18px 25px 18px 60px',
          fontSize: '16px',
          border: isFocused 
            ? '3px solid transparent' 
            : '3px solid transparent',
          borderRadius: '16px',
          outline: 'none',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          background: isFocused
            ? 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #667eea, #764ba2) border-box'
            : 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #e0e0e0, #d0d0d0) border-box',
          boxShadow: isFocused
            ? '0 8px 30px rgba(102, 126, 234, 0.15), 0 0 0 1px rgba(102, 126, 234, 0.1)'
            : '0 4px 15px rgba(0, 0, 0, 0.08)',
          transform: isFocused ? 'translateY(-2px)' : 'translateY(0)'
        }}
      />
      <div style={{
        position: 'absolute',
        left: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '20px',
        color: isFocused ? '#667eea' : '#888',
        transition: 'all 0.3s ease',
        animation: isFocused ? 'pulse 2s infinite' : 'none'
      }}>
        🔍
      </div>
      
      {/* Animated gradient border effect */}
      {isFocused && (
        <div style={{
          position: 'absolute',
          top: '-3px',
          left: '-3px',
          right: '-3px',
          bottom: '-3px',
          borderRadius: '19px',
          background: 'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c, #667eea)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 3s ease infinite',
          zIndex: -1
        }} />
      )}
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: translateY(-50%) scale(1); }
          50% { transform: translateY(-50%) scale(1.1); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
});

export default SearchBar;