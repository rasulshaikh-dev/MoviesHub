import { Link } from "react-router-dom";
import "../styles/hero.css";

function Hero({ movie }) {
  if (!movie) return null;

  return (
    <section className="hero" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}>
      <div className="hero-content">
        <h1>{movie.title || movie.name}</h1>
        <p>{movie.overview}</p>
        <div className="hero-buttons">
          <Link to={`/movie/${movie.id}`} className="play-btn">▶ Play</Link>
          <Link to={`/movie/${movie.id}`} className="info-btn">ⓘ More Info</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;