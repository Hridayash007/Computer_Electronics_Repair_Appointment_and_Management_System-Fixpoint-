
import { Link } from "react-router-dom";
import { useState } from "react";

function Hero() {
  const [user] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("fixpointUser"));
    } catch {
      return null;
    }
  });

  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          COMPUTER & ELECTRONICS REPAIR MANAGEMENT
        </span>

        <h1>
          Your Repairs,
          <span> Made Simple.</span>
        </h1>

        <p>
          From booking your repair to following its progress,
          FixPoint brings your computer and electronics repair
          experience together in one convenient place.
        </p>

        <div className="hero-buttons">
          {user ? (
            <>
              <Link to="/dashboard" className="primary-btn">
                Go to Dashboard
              </Link>

              <a href="/#features" className="secondary-btn">
                Explore Services
              </a>
            </>
          ) : (
            <>
              <Link to="/register" className="primary-btn">
                Get Started
              </Link>

              <Link to="/login" className="secondary-btn">
                Log in
              </Link>
            </>
          )}
        </div>

        <div className="hero-note">
          <span className="hero-note-line"></span>
          Simple booking. Transparent tracking. Better service.
        </div>
      </div>

      <div className="hero-visual">
        <img
  src="/gallery/repair-workshop.png"
  alt="Technician repairing a laptop at the FixPoint workshop"
  className="hero-image"
/> </div>
    </section>
  );
}

export default Hero;
