
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";

import { registerAccount } from "../services/auth";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await registerAccount({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      navigate("/login", {
        replace: true,
        state: {
          message: `${result.message}. Please log in.`,
        },
      });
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
            <img
              src="/gallery/fixpoint-logo.webp"
              alt="FixPoint"
              className="fixpoint-logo-auth"
            />
          </Link>

          <h1>
            Repairs, tracked from
            booking to pickup.
          </h1>

          <p>
            Book appointments, follow every repair step, and keep
            parts under control in one place.
          </p>
        </div>
      </section>

      <section className="login-section">
        <AuthCard>
          <div className="register-card">
            <h2>Create your account</h2>

            <p className="login-subtitle">
              Choose how you want to use FixPoint.
            </p>

            <form onSubmit={handleSubmit}>
              <fieldset className="role-selection">
                <legend>Register as</legend>

                {[
                  { value: "customer", label: "Customer" },
                  { value: "technician", label: "Technician" },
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
                label="Full name"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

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
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <PasswordInput
                label="Confirm password"
                name="confirmPassword"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                className="login-button"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Creating account..."
                  : "Create account"}
              </Button>
            </form>

            <p className="register-link">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>
        </AuthCard>
      </section>
    </div>
  );
}

export default Register;
