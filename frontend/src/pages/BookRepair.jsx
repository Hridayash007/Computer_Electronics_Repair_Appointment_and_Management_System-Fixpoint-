
import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import { bookAppointment } from "../services/appointment";

function BookRepair() {
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const timeSlots = [
    "09:00",
    "10:30",
    "12:00",
    "14:00",
    "15:30",
    "16:30",
  ];

  const today = new Date();
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const files = formData.getAll("repairFiles").filter(
      (file) => file instanceof File && file.size > 0
    );

    if (files.length > 5) {
      setError("You can upload a maximum of 5 files.");
      return;
    }

    const appointmentData = new FormData();

    appointmentData.append(
      "device_type",
      formData.get("deviceType").trim()
    );
    appointmentData.append(
      "brand_model",
      formData.get("brandModel").trim()
    );
    appointmentData.append(
      "problem_description",
      formData.get("problem").trim()
    );
    appointmentData.append(
      "preferred_date",
      formData.get("preferredDate")
    );
    appointmentData.append("preferred_time", selectedTime);

    files.forEach((file) => {
      appointmentData.append("attachments", file);
    });

    try {
      setLoading(true);

      const result = await bookAppointment(appointmentData);

      setMessage(
        result.message || "Appointment booked successfully!"
      );

      form.reset();
      setSelectedTime("14:00");
    } catch (err) {
      setError(err.message || "Unable to book appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="book-repair-page">
        <div className="book-repair-container">

          <div className="book-repair-header">
            <div>
              <h1>Book a Repair Appointment</h1>
              <p>
                Tell us about your device and choose your preferred
                appointment date and time.
              </p>
            </div>
          </div>

          {message && (
            <div className="book-repair-success" role="status">
              {message}
            </div>
          )}

          {error && (
            <div className="book-repair-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="book-repair-grid">

              <section className="book-repair-card">
                <h2>Device Information</h2>

                <p className="book-repair-subtitle">
                  Provide details about the device that needs repair.
                </p>

                <div className="book-repair-field">
                  <label htmlFor="deviceType">Device Type</label>

                  <select
                    id="deviceType"
                    name="deviceType"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select device type
                    </option>
                    <option value="Laptop">Laptop</option>
                    <option value="Desktop Computer">
                      Desktop Computer
                    </option>
                    <option value="Monitor">Monitor</option>
                    <option value="Keyboard">Keyboard</option>
                    <option value="Other Electronics">
                      Other Electronics
                    </option>
                  </select>
                </div>

                <div className="book-repair-field">
                  <label htmlFor="brandModel">Brand and Model</label>

                  <input
                    id="brandModel"
                    name="brandModel"
                    type="text"
                    placeholder="e.g. Dell XPS 13"
                    required
                  />
                </div>

                <div className="book-repair-field">
                  <label htmlFor="problem">Problem Description</label>

                  <textarea
                    id="problem"
                    name="problem"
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
                    name="repairFiles"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    multiple
                  />

                  <small>
                    Upload up to 5 files (JPG, PNG, WebP or PDF).
                    Maximum size: 5 MB per file.
                  </small>
                </div>
              </section>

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
                    name="preferredDate"
                    min={minimumDate}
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
                        disabled={loading}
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
                  disabled={loading}
                >
                  {loading ? "Booking..." : "Book Appointment"}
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
