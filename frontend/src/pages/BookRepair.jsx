
import { useState } from "react";
import "./BookRepair.css";

function BookRepair() {
  const [selectedTime, setSelectedTime] = useState("14:00");

  const timeSlots = [
    "09:00",
    "10:30",
    "12:00",
    "14:00",
    "15:30",
    "16:30",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Static demo: Appointment form submitted!");
  };

  return (
    <div className="booking-page">

      {/* Sidebar */}
      <aside className="booking-sidebar">
        <div className="booking-logo">
          <h2>FixPoint</h2>
          <span>Customer</span>
        </div>

        <nav className="booking-navigation">
          <a href="/book-repair" className="active">
            Book a repair
          </a>

          <a href="/my-repairs">My repairs</a>
          <a href="/feedback">Feedback</a>
          <a href="/profile">Profile</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="booking-main">

        <div className="booking-heading">
          <h1>Book a repair appointment</h1>
          <p>Tell us about the device and pick a time.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="booking-content">

            {/* Device Information */}
            <section className="booking-card">
              <h2>Device and problem</h2>

              <div className="booking-field">
                <label htmlFor="deviceType">Device type</label>
                <select id="deviceType" required>
                  <option value="">Select device</option>
                  <option>Laptop</option>
                  <option>Desktop Computer</option>
                  <option>Monitor</option>
                  <option>Keyboard</option>
                  <option>Other Electronics</option>
                </select>
              </div>

              <div className="booking-field">
                <label htmlFor="brandModel">Brand and model</label>
                <input
                  type="text"
                  id="brandModel"
                  placeholder="e.g. Dell XPS 13 9310"
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="problem">What is wrong?</label>
                <textarea
                  id="problem"
                  placeholder="Describe the problem and when it started"
                  rows="4"
                  required
                />
              </div>

              <label className="booking-upload">
                <input type="file" accept="image/*,.pdf" multiple />
                <span>
                  Upload device photos or warranty receipt
                </span>
              </label>
            </section>

            {/* Date and Time */}
            <section className="booking-card">
              <h2>Pick a date and time</h2>

              <div className="booking-field">
                <label htmlFor="preferredDate">Preferred date</label>
                <input
                  type="date"
                  id="preferredDate"
                  defaultValue="2026-10-08"
                  required
                />
              </div>

              <div className="booking-field">
                <label>Available time</label>

                <div className="booking-time-slots">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      className={`booking-time ${
                        selectedTime === time ? "selected" : ""
                      } ${time === "12:00" ? "unavailable" : ""}`}
                      disabled={time === "12:00"}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="booking-submit">
                Book appointment
              </button>
            </section>

          </div>
        </form>
      </main>
    </div>
  );
}

export default BookRepair;
