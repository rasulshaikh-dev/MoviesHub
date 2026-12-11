
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pages.css";

function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) return;

    navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="search"
        placeholder="Search movies, TV shows..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search movies and TV shows"
      />

      <button type="submit" disabled={!query.trim()}>
        <span>⌕</span>
        Search
      </button>
    </form>
  );
}

export default SearchBar;
