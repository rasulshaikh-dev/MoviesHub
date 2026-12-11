import { Link } from "react-router-dom";
import "../styles/pages.css";

const profiles = [
  { id: 1, name: "Rasul Shaikh", letter: "R" },
  { id: 2, name: "Avinash Rathod", letter: "A" },
  { id: 3, name: "Manoj ", letter: "M" },
];

function Profiles() {
  return (
    <div className="profiles-page">
      <div className="profiles-container">
        <h1>Who's watching?</h1>
        <div className="profiles-list">
          {profiles.map((profile) => (
            <Link key={profile.id} to="/home" className="profile-card">
              <div className="profile-placeholder">{profile.letter}</div>
              <h2>{profile.name}</h2>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profiles;