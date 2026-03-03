export const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (query = "popular") => {
  const url =
    query === "popular"
      ? `${BASE_URL}/movie/popular?api_key=${API_KEY}`
      : `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("TMDB fetch failed");
  return res.json();
};

export const getImageUrl = (path) =>
  path ? `https://image.tmdb.org/t/p/w500${path}` : "";