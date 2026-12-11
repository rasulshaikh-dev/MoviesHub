import { Link } from "react-router-dom";
import "../styles/pages.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <p className="not-found-code">404</p>
        <h1>Lost your way?</h1>
        <p className="not-found-message">Sorry, we can't find that page.</p>
        <Link to="/home" className="not-found-button">Go to Home</Link>
      </div>
    </div>
  );
}

export default NotFound;