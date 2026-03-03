const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "";
const BASE_URL = "https://api.themoviedb.org/3";

class MovieService {
  static instance;

  constructor() {
    if (MovieService.instance) return MovieService.instance;
    MovieService.instance = this;
  }

  async searchMovies(query) {
    try {
      if (!query) return { results: [] };

      const url =
        `${BASE_URL}/search/movie?api_key=${API_KEY}` +
        `&query=${encodeURIComponent(query)}`;

      const res = await fetch(url);

      if (!res.ok) {
        console.error("TMDB HTTP error:", res.status);
        return { results: [] };
      }

      return await res.json();
    } catch (err) {
      console.error("TMDB fetch crash:", err);
      return { results: [] };
    }
  }

  getPoster(path) {
    if (!path) {
      return "https://via.placeholder.com/150x220?text=No+Image";
    }
    return `https://image.tmdb.org/t/p/w500${path}`;
  }
}

export const movieService = new MovieService();