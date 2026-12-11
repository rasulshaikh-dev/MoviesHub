
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";
import Loading from "../components/Loading";
import { getPopularTVShows, getImageUrl } from "../services/movieApi";
import "../styles/pages.css";

function TVShows() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadShows = async () => {
      try {
        const data = await getPopularTVShows();
        setShows(data.results || []);
      } catch (error) {
        console.error("Failed to load TV shows:", error);
      } finally {
        setLoading(false);
      }
    };

    loadShows();
  }, []);

  if (loading) return <Loading />;

  const featuredShow = shows[0];

  const openShow = () => {
    if (featuredShow) {
      navigate(`/movie/${featuredShow.id}`, {
        state: { from: "/tv-shows" },
      });
    }
  };

  return (
    <div className="tv-shows-page">
      <Navbar />

      {featuredShow && (
        <section
          className="tv-hero"
          style={{
            backgroundImage: `url(${getImageUrl(
              featuredShow.backdrop_path,
              "original"
            )})`,
          }}
        >
          <div className="tv-hero-overlay">
            <div className="tv-hero-content">
              <p className="tv-hero-label">TV SHOW</p>

              <h1>{featuredShow.name}</h1>

              <p>{featuredShow.overview}</p>

              <div className="tv-hero-buttons">
                <button
                  type="button"
                  className="play-btn"
                  onClick={openShow}
                >
                  ▶ Play
                </button>

                <button
                  type="button"
                  className="info-btn"
                  onClick={openShow}
                >
                  ⓘ More Info
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className="tv-shows-content">
        <MovieRow title="Popular TV Shows" movies={shows} />
      </main>

      <Footer />
    </div>
  );
}

export default TVShows;
