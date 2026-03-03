import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./UI/pages/Home.jsx";
import Watchlist from "./UI/pages/Watchlist.jsx";
import MovieDetails from "./UI/pages/MovieDetails.jsx";
import { WatchlistProvider } from "./context/WatchlistContext.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </WatchlistProvider>
    </BrowserRouter>
  );
}