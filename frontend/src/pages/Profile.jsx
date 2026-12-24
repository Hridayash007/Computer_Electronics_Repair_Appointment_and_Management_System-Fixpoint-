
import { useState } from "react";
import Navbar from "../components/layout/Navbar";

function Profile() {
  let storedUser = {};

  try {
    storedUser = JSON.parse(sessionStorage.getItem("fixpointUser")) || {};
  } catch {
    storedUser = {};
  }

  const role = (storedUser.role || "customer").toLowerCase();

  const roleDetails = {
    admin: {
      title: "Administrator",
      description: "Manage the FixPoint repair management system.",
      initials: "AD",
      details: [
        ["Account Type", "System Administrator"],
        ["Access Level", "Full Access"],
        ["Department", "Management"],
      ],
    },
    technician: {
      title: "Technician",
      description: "Manage assigned repairs and update repair progress.",
      initials: "TC",
      details: [
        ["Account Type", "Repair Technician"],
        ["Department", "Technical Services"],
        ["Responsibilities", "Repair and Maintenance"],
      ],
    },
    customer: {
      title: "Customer",
      description: "Manage your account and track your repair appointments.",
      initials: "CU",
      details: [
        ["Account Type", "Customer"],
        ["Service", "Computer & Electronics Repair"],
        ["Access", "Customer Dashboard"],
      ],
    },
  };

  const currentRole = roleDetails[role] || roleDetails.customer;

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: storedUser.name || storedUser.full_name || "",
    email: storedUser.email || "",
    phone: storedUser.phone || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...storedUser,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };

    sessionStorage.setItem("fixpointUser", JSON.stringify(updatedUser));
    setMessage("Profile updated in this browser session.");
    setIsEditing(false);
  };

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-container">
          <div className="profile-heading">
            <div>
              <h1>My Profile</h1>
              <p>View and manage your FixPoint account information.</p>
            </div>
          </div>

          {/* Profile Header */}
          <section className="profile-header-card">
            <div className="profile-avatar">
              {formData.name
                ? formData.name
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((word) => word[0].toUpperCase())
                    .join("")
                : currentRole.initials}
            </div>

            <div className="profile-header-info">
              <h2>{formData.name || "FixPoint User"}</h2>
              <p>{formData.email || "No email available"}</p>
              <span className="profile-role">{currentRole.title}</span>
            </div>

            <button
              type="button"
              className="profile-edit-button"
              onClick={() => {
                setIsEditing(!isEditing);
                setMessage("");
              }}
            >
              {isEditing ? "Cancel Editing" : "Edit Profile"}
            </button>
          </section>

          {message && (
            <p className="profile-message" role="status">
              {message}
            </p>
          )}

          <div className="profile-content-grid">
            {/* Personal Information */}
            <section className="profile-card">
              <div className="profile-card-heading">
                <h2>Personal Information</h2>
              </div>

              {isEditing ? (
                <form onSubmit={handleSave} className="profile-form">
                  <div className="profile-form-group">
                    <label htmlFor="profileName">Full Name</label>
                    <input
                      id="profileName"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="profileEmail">Email Address</label>
                    <input
                      id="profileEmail"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="profilePhone">Phone Number</label>
                    <input
                      id="profilePhone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="profile-save-button">
                    Save Changes
                  </button>
                </form>
              ) : (
                <div className="profile-information-list">
                  <div className="profile-information-item">
                    <span>Full Name</span>
                    <strong>{formData.name || "Not provided"}</strong>
                  </div>

                  <div className="profile-information-item">
                    <span>Email Address</span>
                    <strong>{formData.email || "Not provided"}</strong>
                  </div>

                  <div className="profile-information-item">
                    <span>Phone Number</span>
                    <strong>{formData.phone || "Not provided"}</strong>
                  </div>

                  <div className="profile-information-item">
                    <span>Account Role</span>
                    <strong>{currentRole.title}</strong>
                  </div>
                </div>
              )}
            </section>

            {/* Role Information */}
            <section className="profile-card">
              <div className="profile-card-heading">
                <h2>Account Information</h2>
              </div>

              <p className="profile-role-description">
                {currentRole.description}
              </p>

              <div className="profile-information-list">
                {currentRole.details.map(([label, value]) => (
                  <div className="profile-information-item" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}

                <div className="profile-information-item">
                  <span>Account Status</span>
                  <strong className="profile-active-status">Active</strong>
                </div>
              </div>
            </section>
          </div>

          {/* Account Security */}
          <section className="profile-card profile-security-card">
            <div className="profile-card-heading">
              <h2>Account Security</h2>
            </div>

            <div className="profile-security-content">
              <div>
                <strong>Password</strong>
                <p>Your password is protected.</p>
              </div>
              <span className="profile-security-label">Protected</span>
            </div>
            <p className="profile-security-note">
              For password changes, use the account password management
              feature when it is available.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}

export default Profile;
