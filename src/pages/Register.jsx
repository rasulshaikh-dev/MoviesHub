import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "../styles/pages.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    setUser({ name, email });
    navigate("/profiles");
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Link to="/" className="logo">MoviesHub</Link>
        <div className="auth-box">
          <h1>Sign Up</h1>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Sign Up</button>
          </form>
          <p>Already have an account? <Link to="/login">Sign in now.</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;