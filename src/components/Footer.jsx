import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* LEFT */}
        <div className="footer-brand">
          <h2>E-Lab Think Tank</h2>
          <p>
            Exploring creativity, technology, and innovation through
            collaborative digital projects.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h3>Navigation</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/challenges">Challenges</Link>
          <Link to="/team">Team</Link>
          <Link to="/prototype">Prototype</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* RIGHT */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: hardthingdoers@gmail.com</p>
          <p>Kigali, Rwanda</p>
          <div className="socials">
            <span>🌐</span>
            <span>📸</span>
            <span>💼</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 E-Lab Think Tank. All rights reserved.</p>
      </div>
    </footer>
  );
}