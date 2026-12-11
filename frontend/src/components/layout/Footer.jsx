
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="home-footer">
      <div>
        <h3>FixPoint</h3>
        <p>Repairs, tracked from booking to pickup.</p>
      </div>

      <div className="footer-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/terms">Terms & Conditions</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} FixPoint. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
