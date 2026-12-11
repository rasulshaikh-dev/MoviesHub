import "../styles/movie.css";

function Trailer({ videoKey }) {
  if (!videoKey) {
    return (
      <div className="trailer-empty">
        <p>Trailer not available.</p>
      </div>
    );
  }
  return (
    <div className="trailer">
      <iframe src={`https://www.youtube.com/embed/${videoKey}`} title="Movie Trailer" allow="autoplay; encrypted-media" allowFullScreen />
    </div>
  );
}

export default Trailer;