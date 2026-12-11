
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/pages.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    localStorage.setItem(
      "user",
      JSON.stringify({ email: email.trim(), rememberMe })
    );

    navigate("/profiles");
  };

  const handleForgotPassword = () => {
    if (!email.trim()) {
      setForgotMessage("Please enter your email address first.");
      return;
    }

    setForgotMessage(
      "Password recovery is not available in this demo."
    );
  };

  return (
    <div className="login-page">
      <header className="login-header">
        <Link to="/" className="login-logo">
          MoviesHub
        </Link>

        <select className="language-select" defaultValue="English">
          <option>English</option>
          <option>हिन्दी</option>
        </select>
      </header>

      <main className="login-main">
        <div className="login-card">
          <h1>Welcome Back</h1>

          <p className="login-subtitle">
            Sign in to discover movies and enjoy your favourite entertainment.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="login-input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}

            {forgotMessage && (
              <p className="login-error" role="status">
                {forgotMessage}
              </p>
            )}

            <button type="submit" className="login-submit">
              Sign In
            </button>

            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={handleForgotPassword}
              >
                Forgot password?
              </button>
            </div>
          </form>

          <div className="login-signup">
            <span>New to MoviesHub?</span>
            <br />
            <Link to="/register">Sign up now.</Link>
          </div>
        </div>
      </main>

      {/* Original Footer - Unchanged */}
      <footer className="login-footer">
        <div className="login-footer-container">
          <p className="login-footer-question">
            Questions? Call{" "}
            <a href="tel:000-800-919-1743">
              000-800-919-1743
            </a>
          </p>

          <div className="login-footer-links">
            <a href="#faq">FAQ</a>
            <a href="#help">Help Centre</a>
            <a href="#account">Account</a>
            <a href="#media">Media Centre</a>
            <a href="#investor">Investor Relations</a>
            <a href="#jobs">Jobs</a>
            <a href="#watch">Ways to Watch</a>
            <a href="#terms">Terms of Use</a>
            <a href="#privacy">Privacy</a>
            <a href="#cookie">Cookie Preferences</a>
            <a href="#corporate">Corporate Information</a>
            <a href="#contact">Contact Us</a>
          </div>

          <p className="login-footer-country">MoviesHub</p>

          <p className="login-footer-recaptcha">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Login;
