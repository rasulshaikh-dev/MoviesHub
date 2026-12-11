import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";
import Footer from "../components/Footer";
import { searchMovies } from "../services/movieApi";
import "../styles/pages.css";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const search = async () => {
      if (!query.trim()) {
        setMovies([]);
        return;
      }
      try {
        setLoading(true);
        const data = await searchMovies(query);
        setMovies(data.results || []);
      } catch (error) {
        console.error("Search failed:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    search();
  }, [query]);

  return (
    <div className="search-page">
      <Navbar />
      <main className="page-content">
        <h1>Search</h1>
        {loading ? (
          <Loading />
        ) : (
          <>
            {query && <h2>Results for "{query}"</h2>}
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            {!loading && query && movies.length === 0 && <p>No movies found.</p>}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Search;