
import { Link, useLocation } from "react-router-dom";
import { getImageUrl } from "../services/movieApi";
import "../styles/movie.css";

function MovieCard({ movie }) {
  const location = useLocation();

  if (!movie) return null;

  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;

  return (
    <Link
      to={`/movie/${movie.id}`}
      state={{ from: location.pathname + location.search }}
      className="movie-card"
    >
      <img src={getImageUrl(movie.poster_path)} alt={title} />

      <div className="movie-card-overlay">
        <h3>{title}</h3>

        <div className="movie-meta">
          <span>{releaseDate ? releaseDate.slice(0, 4) : "N/A"}</span>
          <span>⭐ {movie.vote_average?.toFixed(1) || "N/A"}</span>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
