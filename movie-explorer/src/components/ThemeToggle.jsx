import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme, isAnimated, toggleAnimation } = useTheme();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      background: 'var(--theme-card-bg)',
      padding: '10px 20px',
      borderRadius: '25px',
      border: '1px solid var(--theme-border)',
      backdropFilter: 'blur(10px)'
    }}>
      <button
        onClick={toggleTheme}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '20px',
          cursor: 'pointer',
          padding: '5px',
          borderRadius: '50%',
          transition: 'transform 0.3s ease',
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.2)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </button>
      
      <button
        onClick={toggleAnimation}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '16px',
          cursor: 'pointer',
          padding: '5px',
          borderRadius: '50%',
          transition: 'transform 0.3s ease',
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.2)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        title={`${isAnimated ? 'Pause' : 'Play'} background animation`}
      >
        {isAnimated ? '⏸️' : '▶️'}
      </button>
    </div>
  );
};

export default ThemeToggle;
