import { movieService } from "../../services/MovieService";

export const createMovie = (raw) => ({
  id: raw?.id ?? Math.random(),
  title: raw?.title ?? "Unknown",
  year: raw?.release_date?.split?.("-")?.[0] ?? "N/A",
  poster: movieService.getPoster(raw?.poster_path),
  rating: raw?.vote_average ?? 0,
});

export const movieFactory = {
  fromSearchResponse(data) {
    if (!data?.results) return [];
    return data.results.map(createMovie);
  },
};