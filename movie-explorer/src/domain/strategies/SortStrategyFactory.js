import {
  sortByRating,
  sortByTitle,
  sortByYear,
} from "./sortStrategies";

export const SortStrategyFactory = {
  get(type) {
    switch (type) {
      case "rating":
        return sortByRating;
      case "title":
        return sortByTitle;
      case "year":
        return sortByYear;
      default:
        return (x) => x;
    }
  },
};