export const sortByRating = (movies) =>
  [...movies].sort((a, b) => b.rating - a.rating);

export const sortByTitle = (movies) =>
  [...movies].sort((a, b) => a.title.localeCompare(b.title));

export const sortByYear = (movies) =>
  [...movies].sort((a, b) => b.year - a.year);