
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("fixpointUser"));
    } catch {
      return null;
    }
  });

  // Identify all dashboard pages
  const dashboardPaths = [
    "/dashboard",
    "/admin/dashboard",
    "/technician/dashboard",
  ];

  const isDashboard = dashboardPaths.includes(location.pathname);

  // Get dashboard route according to user role
  const dashboardRoutes = {
    admin: "/admin/dashboard",
    technician: "/technician/dashboard",
    customer: "/dashboard",
  };

  const dashboardPath = user
    ? dashboardRoutes[user.role]
    : "/login";

  const handleLogout = () => {
    sessionStorage.removeItem("fixpointUser");
    setUser(null);
    navigate("/", { replace: true });
  };

  return (
    <nav className="home-navbar">
      {/* Logo */}
      <Link to="/" className="home-logo">
        FixPoint
      </Link>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>

        {!isDashboard && (
          <>
            <a href="/#features">Features</a>
            <Link to="/terms">Terms & Conditions</Link>
          </>
        )}

        {user && dashboardPath !== "/login" && (
          <Link to={dashboardPath}>
            Dashboard
          </Link>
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
