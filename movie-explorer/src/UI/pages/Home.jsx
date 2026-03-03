import { useEffect, useState } from "react";
import { fetchMovies } from "../../api/movieapi.js";
import MovieCard from "../../components/MovieCard.jsx";
import { Search, Mic } from "lucide-react";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      const data = await fetchMovies(searchTerm);
      setMovies(data);
      setLoading(false);
    }
    loadMovies();
  }, [searchTerm]);

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Voice search is not supported in your browser');
    }
  };

  return (
    <>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        padding: '20px',
        marginBottom: '20px'
      }}>
        <div style={{
          position: 'relative',
          width: "500px",
          maxWidth: "90%"
        }}>
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            style={{
              width: "100%",
              padding: "16px 50px 16px 50px",
              borderRadius: "50px",
              border: isFocused ? "2px solid #f97316" : "2px solid #374151",
              background: "#1f2937",
              color: "white",
              fontSize: "16px",
              outline: "none",
              transition: "all 0.3s ease",
              boxShadow: isFocused 
                ? "0 0 20px rgba(249, 115, 22, 0.5), 0 0 40px rgba(249, 115, 22, 0.3)" 
                : "0 4px 6px rgba(0, 0, 0, 0.1)",
              transform: isFocused ? "scale(1.02)" : "scale(1)"
            }}
          />
          
          {/* Search Icon */}
          <Search 
            size={20} 
            color="#9ca3af"
            style={{
              position: 'absolute',
              left: '18px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none'
            }}
          />
          
          {/* Voice Search Mic */}
          <button
            onClick={handleVoiceSearch}
            onMouseEnter={(e) => {
              e.target.style.background = isListening ? '#dc2626' : '#374151';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = isListening ? '#dc2626' : 'transparent';
            }}
            style={{
              position: 'absolute',
              right: '18px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: isListening ? '#dc2626' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '50%',
              transition: 'all 0.3s ease',
              animation: isListening ? 'pulse 1.5s infinite' : 'none'
            }}
          >
            <Mic 
              size={20} 
              color={isListening ? '#ffffff' : '#9ca3af'}
              style={{
                animation: isListening ? 'pulse 1.5s infinite' : 'none'
              }}
            />
          </button>
        </div>
      </div>

      {loading && <p style={{ textAlign: "center", color: "#9ca3af" }}>Loading...</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: translateY(-50%) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateY(-50%) scale(1.1);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-50%) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}