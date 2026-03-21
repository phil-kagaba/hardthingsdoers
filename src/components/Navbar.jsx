import { Link } from "react-router-dom";
import { GiLaurelsTrophy } from "react-icons/gi"; // elegant premium icon

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <GiLaurelsTrophy className="logo-icon" style={{ color: "#c6ff00" }} />
        <span>HardThingDoers</span>
      </div>

      {/* LINKS */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/challenges">Challenges</Link>
        <Link to="/team">Team</Link>
        <Link to="/prototype">Prototype</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* BUTTON */}
      <button className="cta">Welcome</button>
    </nav>
  );
}