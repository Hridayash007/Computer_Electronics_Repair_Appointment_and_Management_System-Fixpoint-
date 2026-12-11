
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* Hero Content */}
      <div className="hero-content">

        <span className="hero-tag">
          COMPUTER & ELECTRONICS REPAIR MANAGEMENT
        </span>

        <h1>
          Your Repairs,
          <span> Made Simple.</span>
        </h1>

        <p>
          Book repair appointments, track your device repair
          progress, and stay updated throughout the entire
          repair process with FixPoint.
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="primary-btn">
            Get Started
          </Link>

          <Link to="/login" className="secondary-btn">
            Log in
          </Link>
        </div>

        <div className="hero-note">
          Simple booking. Transparent tracking. Better service.
        </div>

      </div>

      {/* Hero Information Card */}
      <div className="hero-visual">

        <div className="repair-card">

          <div className="repair-card-header">

            <div>
              <span className="card-label">
                FIXPOINT SERVICE
              </span>

              <h3>Repair Management</h3>
            </div>

            <span className="status-badge">
              Organised
            </span>

          </div>

          <div className="repair-icon">
            <span>🔧</span>
          </div>

          <h3>Everything in one place</h3>

          <p>
            Manage appointments, repair updates and spare
            parts through one convenient platform.
          </p>

          <div className="repair-card-footer">
            <span>Appointments</span>
            <span>Repair Tracking</span>
            <span>Inventory</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
