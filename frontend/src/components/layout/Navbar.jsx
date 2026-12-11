
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="home-navbar">

      {/* FixPoint Logo */}
      <Link to="/" className="home-logo">
        FixPoint
      </Link>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#features">Features</a>
        <Link to="/terms">Terms & Conditions</Link>
      </div>

      {/* Authentication Buttons */}
      <div className="nav-buttons">
        <Link to="/login" className="nav-login">
          Log in
        </Link>

        <Link to="/register" className="nav-register">
          Get Started
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
