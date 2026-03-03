const API_KEY = "138a95a4db8a36bdf92b25fca1e02688";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

export async function fetchMovies(query = "") {
  let url;

  if (query) {
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`;
  } else {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    rating: movie.vote_average,
    poster: movie.poster_path
      ? IMG_BASE + movie.poster_path
      : null,
  }));
}

export const fetchCartoonMovies = async () => {
  const res = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16`
  );
  return res.json();
};

export const fetchMovieDetails = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,credits`
  );
  return res.json();
};