import { useState } from "react";
import "../styles/pages.css";

function FilterBar({ onFilterChange }) {
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("popular");
  const handleGenreChange = (e) => {
    const value = e.target.value;
    setGenre(value);
    onFilterChange?.({ genre: value, sort });
  };
  const handleSortChange = (e) => {
    const value = e.target.value;
    setSort(value);
    onFilterChange?.({ genre, sort: value });
  };
  return (
    <div className="filter-bar">
      <select value={genre} onChange={handleGenreChange}>
        <option value="all">All Genres</option>
        <option value="28">Action</option>
        <option value="35">Comedy</option>
        <option value="18">Drama</option>
        <option value="27">Horror</option>
        <option value="10749">Romance</option>
        <option value="878">Sci-Fi</option>
        <option value="53">Thriller</option>
      </select>
      <select value={sort} onChange={handleSortChange}>
        <option value="popular">Popular</option>
        <option value="rating">Top Rated</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  );
}

export default FilterBar;