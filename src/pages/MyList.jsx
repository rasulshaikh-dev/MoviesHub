import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import "../styles/pages.css";

function MyList() {
  const myList = JSON.parse(localStorage.getItem("myList")) || [];

  return (
    <div className="my-list-page">
      <Navbar />
      <main className="my-list-container">
        <div className="my-list-header">
          <span>MY COLLECTION</span>
          <h1>My List</h1>
          <p>Your favorite movies and TV shows, all in one place.</p>
        </div>
        {myList.length === 0 ? (
          <div className="my-list-empty">
            <div className="empty-icon">♡</div>
            <h2>Your list is empty</h2>
            <p>Movies and TV shows that you add to your list will appear here.</p>
            <Link to="/movies" className="browse-btn">Browse Movies</Link>
          </div>
        ) : (
          <div className="movies-grid">
            {myList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default MyList;