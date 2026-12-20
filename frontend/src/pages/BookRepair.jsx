
import { useState } from "react";
import Navbar from "../components/layout/Navbar";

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
    alert("Appointment form submitted successfully!");
  };

  return (
    <>
      <Navbar />

      <main className="book-repair-page">
        <div className="book-repair-container">

          {/* Page Heading */}
          <div className="book-repair-header">
            <div>
              <h1>Book a Repair Appointment</h1>
              <p>
                Tell us about your device and choose your preferred
                appointment date and time.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="book-repair-grid">

              {/* Device Information */}
              <section className="book-repair-card">
                <h2>Device Information</h2>
                <p className="book-repair-subtitle">
                  Provide details about the device that needs repair.
                </p>

                <div className="book-repair-field">
                  <label htmlFor="deviceType">Device Type</label>
                  <select id="deviceType" required defaultValue="">
                    <option value="" disabled>
                      Select device type
                    </option>
                    <option>Laptop</option>
                    <option>Desktop Computer</option>
                    <option>Monitor</option>
                    <option>Keyboard</option>
                    <option>Other Electronics</option>
                  </select>
                </div>

                <div className="book-repair-field">
                  <label htmlFor="brandModel">Brand and Model</label>
                  <input
                    id="brandModel"
                    type="text"
                    placeholder="e.g. Dell XPS 13"
                    required
                  />
                </div>

                <div className="book-repair-field">
                  <label htmlFor="problem">Problem Description</label>
                  <textarea
                    id="problem"
                    rows="5"
                    placeholder="Describe the problem with your device..."
                    required
                  />
                </div>

                <div className="book-repair-field">
                  <label htmlFor="repairFiles">
                    Device Photos / Warranty Receipt
                  </label>
                  <input
                    id="repairFiles"
                    type="file"
                    accept="image/*,.pdf"
                    multiple
                  />
                  <small>
                    You can upload device photos or a warranty receipt.
                  </small>
                </div>
              </section>

              {/* Appointment Details */}
              <section className="book-repair-card">
                <h2>Appointment Details</h2>
                <p className="book-repair-subtitle">
                  Choose your preferred repair appointment.
                </p>

                <div className="book-repair-field">
                  <label htmlFor="preferredDate">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div className="book-repair-field">
                  <label>Available Time Slots</label>

                  <div className="book-repair-time-slots">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={
                          selectedTime === time
                            ? "book-repair-time selected"
                            : "book-repair-time"
                        }
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="book-repair-note">
                  <strong>Note:</strong>
                  <p>
                    Your appointment will be subject to confirmation
                    by the FixPoint team.
                  </p>
                </div>

                <button
                  type="submit"
                  className="book-repair-submit"
                >
                  Book Appointment
                </button>
              </section>

            </div>
          </form>
        </div>
      </main>
    </>
  );
}

export default BookRepair;
