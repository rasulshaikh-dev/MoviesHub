
import { Link } from "react-router-dom";
import "../styles/global.css";

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="footer">

      {/* Main Footer */}
      <div className="footer-main">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            MoviesHub<span></span>
          </Link>

          <p>
            Your destination for movies, TV shows, and entertainment.
          </p>

          <p>
            Discover stories. Explore cinema. Enjoy every moment.
          </p>

          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/tv-shows">TV Shows</Link>
          <Link to="/search">Discover</Link>
          <Link to="/my-list">My Watchlist</Link>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <a href="mailto:support@movieshub.example">Contact Us</a>
          <Link to="/profiles">Profiles</Link>
          <Link to="/login">Sign In</Link>
          <Link to="/register">Create Account</Link>
        </div>

        <div className="footer-column">
          <h3>About</h3>
          <Link to="/">About MoviesHub</Link>
          <Link to="/movies">Popular Movies</Link>
          <Link to="/search">Explore Content</Link>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Use</a>
          <a href="#cookies">Cookie Preferences</a>
          <a href="#disclaimer">Disclaimer</a>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="footer-bottom-brand">
          <p>
            © {new Date().getFullYear()} MoviesHub. All rights reserved.
          </p>
        </div>

        <div className="footer-bottom-links">
          <a href="#privacy">Privacy</a>
          <span>|</span>
          <a href="#terms">Terms</a>
          <span>|</span>
          <a href="#cookies">Cookies</a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
