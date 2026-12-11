
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const searchQuery = query.trim();
    if (!searchQuery) return;

    navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <nav className="navbar">
      <Link to="/home" className="MoviesHub">
        MoviesHub
      </Link>

      <div className="navbar-links">
        <Link to="/home">Home</Link>
        <Link to="/tv-shows">TV Shows</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/my-list">My List</Link>
      </div>

      <div className="navbar-actions">
        <div className={`navbar-search ${searchOpen ? "active" : ""}`}>
          {searchOpen && (
            <form onSubmit={handleSearch}>
              <input
                type="search"
                placeholder="Search movies, TV shows..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label="Search movies and TV shows"
              />
            </form>
          )}

          <button
            type="button"
            className="search-toggle"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            ⌕
          </button>
        </div>

        <Link to="/profiles" className="navbar-profile">
          Profile
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
