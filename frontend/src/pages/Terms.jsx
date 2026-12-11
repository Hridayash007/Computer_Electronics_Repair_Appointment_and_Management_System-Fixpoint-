
import { Link } from "react-router-dom";

function Terms() {
  return (
    <div style={{ padding: "50px", color: "#14213f" }}>
      <h1>Terms and Conditions</h1>

      <p>
        Welcome to FixPoint. By using our platform, you agree
        to follow our terms and conditions.
      </p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default Terms;
