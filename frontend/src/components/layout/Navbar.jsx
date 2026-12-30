
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("fixpointUser"));
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    sessionStorage.removeItem("fixpointUser");
    setUser(null);
    navigate("/", { replace: true });
  };

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "technician"
      ? "/technician/dashboard"
      : "/dashboard";

  return (
    <nav className="home-navbar">
      {/* Logo */}
      <Link to="/" className="home-logo">
        <img
          src="/gallery/fixpoint-logo.webp"
          alt="FixPoint"
          className="fixpoint-logo-navbar"
        />
      </Link>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* Logged-out navigation */}
        {!user && (
          <>
            <a href="/#features">Features</a>
            <Link to="/terms">Terms & Conditions</Link>
          </>
        )}

        {/* Dashboard for all logged-in users */}
        {user && (
          <Link to={dashboardPath}>
            Dashboard
          </Link>
        )}

        {/* =========================
            ADMIN NAVIGATION
        ========================= */}
        {user?.role === "admin" && (
          <>
            <Link to="/admin/appointments">
              Appointments
            </Link>

            <Link to="/admin/technicians">
              Assign Technicians
            </Link>

            <Link to="/admin/inventory">
              Inventory
            </Link>

            <Link to="/admin/reports">
              Reports
            </Link>
          </>
        )}

        {/* =========================
            TECHNICIAN NAVIGATION
        ========================= */}
        {user?.role === "technician" && (
          <>
            <Link to="/technician/jobs">
              My Jobs
            </Link>

            <Link to="/technician/parts-used">
              Parts Used
            </Link>

            <Link to="/technician/profile">
              Profile
            </Link>
          </>
        )}

        {/* =========================
            CUSTOMER NAVIGATION
        ========================= */}
        {user?.role === "customer" && (
          <>
            <Link to="/book-repair">
              Book a Repair
            </Link>

            <Link to="/repair-tracking">
              My Repairs
            </Link>

            <Link to="/feedback">
              Feedback
            </Link>

            <Link to="/profile">
              Profile
            </Link>
          </>
        )}
      </div>

      {/* Authentication Buttons */}
      <div className="nav-buttons">
        {user ? (
          <>
            <span className="navbar-user">
              {user.name || "Welcome"}
            </span>

            <button
              type="button"
              className="nav-logout"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">
              Log in
            </Link>

            <Link to="/register" className="nav-register">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
