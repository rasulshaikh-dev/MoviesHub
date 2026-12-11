import { Link } from "react-router-dom";
import "../styles/pages.css";

function ProfileCard({ profile }) {
  if (!profile) return null;

  return (
    <Link to="/" className="profile-card" state={{ profile }}>
      <img src={profile.avatar} alt={profile.name} className="profile-avatar" />
      <h3>{profile.name}</h3>
    </Link>
  );
}

export default ProfileCard;