
import { useState } from "react";

function PasswordInput({
  label,
  name,
  value,
  onChange,
  placeholder = "Enter your password",
  required = false,
  error,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="form-group">
      {label && <label htmlFor={name}>{label}</label>}

      <div className="password-input-wrapper">
        <input
          id={name}
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword((current) => !current)}
          disabled={disabled}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      {error && <small className="input-error">{error}</small>}
    </div>
  );
}

export default PasswordInput;
