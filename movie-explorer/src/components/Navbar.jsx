import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">🎬 Movie Explorer</h1>

      <Link to="/watchlist" className="watchlist-btn">
        📌 Watchlist
      </Link>
    </nav>
  );
}