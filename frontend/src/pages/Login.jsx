
import { useState } from "react";

import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { loginAccount } from "../services/auth";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "customer",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    location.state?.message || ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      const result = await loginAccount(formData);

      sessionStorage.setItem(
        "fixpointUser",
        JSON.stringify(result.user)
      );

      // Redirect according to the logged-in user's role
      const dashboardRoutes = {
        admin: "/admin/dashboard",
        technician: "/technician/dashboard",
        customer: "/dashboard",
      };

      const destination = dashboardRoutes[result.user.role];

      if (!destination) {
        throw new Error("Invalid account role.");
      }

      setFormData((current) => ({
        ...current,
        password: "",
      }));

      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-banner">
        <div className="brand-content">
          <Link to="/" className="brand-home">
            FixPoint
          </Link>

          <h1>
            Repairs, tracked from
            booking to pickup.
          </h1>

          <p>
            Book appointments, follow every repair step,
            and keep parts under control in one place.
          </p>
        </div>
      </section>

      <section className="login-section">
        <AuthCard>
          <h2>Welcome back</h2>

          <p className="login-subtitle">
            Log in to manage your repairs.
          </p>

          <form onSubmit={handleSubmit}>
            <fieldset className="role-selection">
              <legend>Log in as</legend>

              {[
                { value: "customer", label: "Customer" },
                { value: "technician", label: "Technician" },
                { value: "admin", label: "Admin" },
              ].map((role) => (
                <label className="role-option" key={role.value}>
                  <input
                    type="radio"
                    name="role"
                    value={role.value}
                    checked={formData.role === role.value}
                    onChange={handleChange}
                  />
                  {role.label}
                </label>
              ))}
            </fieldset>

            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <PasswordInput
              label="Password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="form-success" role="status">
                {success}
              </p>
            )}

            <Button
              type="submit"
              className="login-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Log in"}
            </Button>
          </form>

          <p className="register-link">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </AuthCard>
      </section>
    </div>
  );
}

export default Login;
