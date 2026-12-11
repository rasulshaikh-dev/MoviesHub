import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import Loading from "../components/Loading";
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies, getNowPlayingMovies } from "../services/movieApi";
import "../styles/pages.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("popular");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        let data;
        if (category === "popular") {
          data = await getPopularMovies();
        } else if (category === "top-rated") {
          data = await getTopRatedMovies();
        } else if (category === "upcoming") {
          data = await getUpcomingMovies();
        } else {
          data = await getNowPlayingMovies();
        }
        setMovies(data.results || []);
      } catch (error) {
        console.error("Failed to load movies:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, [category]);

  return (
    <div className="movies-page">
      <Navbar />
      <main className="movies-container">
        <div className="movies-header">
          <div>
            <span className="page-label">MoviesHub</span>
            <h1>Movies</h1>
          </div>
          <div className="movie-filters">
            <button className={category === "popular" ? "active" : ""} onClick={() => setCategory("popular")}>Popular</button>
            <button className={category === "top-rated" ? "active" : ""} onClick={() => setCategory("top-rated")}>Top Rated</button>
            <button className={category === "upcoming" ? "active" : ""} onClick={() => setCategory("upcoming")}>Upcoming</button>
            <button className={category === "now-playing" ? "active" : ""} onClick={() => setCategory("now-playing")}>Now Playing</button>
          </div>
        </div>
        {loading ? (
          <Loading />
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
        {!loading && movies.length === 0 && (
          <div className="empty-state">
            <h2>No movies found</h2>
            <p>Try another category.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Movies;