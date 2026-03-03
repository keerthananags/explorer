export const initialState = {
  movies: [],
  watchlist: [],
};

export const movieReducer = (state, action) => {
  switch (action.type) {
    case "SEARCH_SUCCESS":
      return { ...state, movies: action.payload };

    case "ADD_TO_WATCHLIST":
      return {
        ...state,
        watchlist: [...state.watchlist, action.payload],
      };

    case "REMOVE_FROM_WATCHLIST":
      return {
        ...state,
        watchlist: state.watchlist.filter(
          (m) => m.id !== action.payload
        ),
      };

    default:
      return state;
  }
};