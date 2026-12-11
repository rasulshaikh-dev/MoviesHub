
import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Trailer from "../components/Trailer";
import Loading from "../components/Loading";
import Footer from "../components/Footer";
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getImageUrl,
} from "../services/movieApi";
import "../styles/pages.css";

function MovieDetails() {
  const { id } = useParams();
  const location = useLocation();

  const backPath = location.state?.from || "/home";

  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInList, setIsInList] = useState(false);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);

        const [movieData, creditsData, videosData] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
          getMovieVideos(id),
        ]);

        setMovie(movieData);
        setCredits(creditsData.cast || []);

        const existingList =
          JSON.parse(localStorage.getItem("myList")) || [];

        const alreadyAdded = existingList.some(
          (item) => item.id === movieData.id
        );

        setIsInList(alreadyAdded);

        const trailerVideo = videosData.results?.find(
          (video) =>
            video.site === "YouTube" && video.type === "Trailer"
        );

        setTrailer(trailerVideo || null);
      } catch (error) {
        console.error("Failed to load movie:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  const toggleMyList = () => {
    if (!movie) return;

    const existingList =
      JSON.parse(localStorage.getItem("myList")) || [];

    if (isInList) {
      const updatedList = existingList.filter(
        (item) => item.id !== movie.id
      );

      localStorage.setItem("myList", JSON.stringify(updatedList));
      setIsInList(false);
    } else {
      const updatedList = [...existingList, movie];

      localStorage.setItem("myList", JSON.stringify(updatedList));
      setIsInList(true);
    }
  };

  if (loading) return <Loading />;

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h2>Movie not found</h2>
        <Link to={backPath}>← Back</Link>
      </div>
    );
  }

  return (
    <div className="movie-details-page">
      <Navbar />

      <section
        className="movie-details-hero"
        style={{
          backgroundImage: `url(${getImageUrl(
            movie.backdrop_path,
            "original"
          )})`,
        }}
      >
        <div className="movie-details-content">
          <h1>{movie.title}</h1>

          <div className="movie-details-meta">
            <span>{movie.release_date?.slice(0, 4) || "N/A"}</span>
            <span>
              {movie.runtime ? `${movie.runtime} min` : "N/A"}
            </span>
            <span>⭐ {movie.vote_average?.toFixed(1) || "N/A"}</span>
          </div>

          <p>{movie.overview}</p>

          <div className="movie-genres">
            {movie.genres?.map((genre) => (
              <span key={genre.id}>{genre.name}</span>
            ))}
          </div>

          <div className="movie-details-buttons">
            <button className="my-list-btn" onClick={toggleMyList}>
              {isInList ? "✓ Remove from My List" : "+ My List"}
            </button>

            <Link to={backPath} className="back-btn">
              ← Back
            </Link>
          </div>
        </div>
      </section>

      {trailer && (
        <section className="trailer-section">
          <h2>Trailer</h2>
          <Trailer videoKey={trailer.key} />
        </section>
      )}

      {credits.length > 0 && (
        <section className="cast-section">
          <h2>Cast</h2>

          <div className="cast-list">
            {credits.slice(0, 10).map((person) => (
              <div className="cast-card" key={person.id}>
                <img
                  src={
                    person.profile_path
                      ? getImageUrl(person.profile_path, "w185")
                      : "/placeholder.jpg"
                  }
                  alt={person.name}
                />

                <h3>{person.name}</h3>
                <p>{person.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default MovieDetails;
