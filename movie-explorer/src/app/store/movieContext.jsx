import { createContext, useContext, useReducer, useEffect } from "react";
import { movieReducer, initialState } from "./movieReducer";
import { storage } from "../../persistence/storage";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    movieReducer,
    initialState,
    () => storage.load() || initialState
  );

  useEffect(() => {
    storage.save(state);
  }, [state]);

  return (
    <MovieContext.Provider value={{ state, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);