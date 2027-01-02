
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import {
  getMyAppointments,
  cancelMyAppointment,
  rescheduleMyAppointment,
} from "../services/appointment";

const repairSteps = [
  {
    status: "pending",
    title: "Appointment booked",
    description: "Your appointment request has been submitted.",
  },
  {
    status: "confirmed",
    title: "Appointment confirmed",
    description: "FixPoint has confirmed your appointment.",
  },
  {
    status: "received",
    title: "Device received",
    description: "Your device has been received by FixPoint.",
  },
  {
    status: "diagnosing",
    title: "Diagnosis",
    description: "Our technician is checking your device.",
  },
  {
    status: "in_progress",
    title: "Repair in progress",
    description: "Your device is currently being repaired.",
  },
  {
    status: "ready_for_pickup",
    title: "Ready for pickup",
    description: "Your device is ready for collection.",
  },
  {
    status: "completed",
    title: "Repair completed",
    description: "Your repair appointment has been completed.",
  },
];

const statusLabels = {
  pending: "Pending",
  confirmed: "Confirmed",
  received: "Device Received",
  diagnosing: "Diagnosing",
  in_progress: "Repair in Progress",
  ready_for_pickup: "Ready for Pickup",
  completed: "Completed",
  cancelled: "Cancelled",
};

function formatDate(date) {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-NP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatTime(time) {
  if (!time) return "Not available";

  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-NP", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function RepairTracking() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [actionError, setActionError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const [showReschedule, setShowReschedule] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleTime, setRescheduleTime] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAppointments() {
      try {
        setLoading(true);
        setError("");

        const result = await getMyAppointments();

        if (active) {
          setAppointments(result.appointments || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load appointments.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAppointments();

    return () => {
      active = false;
    };
  }, []);

  const handleFeedback = () => {
    alert("Feedback feature will be available soon!");
  };

  // Cancel customer appointment
const handleCancelAppointment = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to cancel this appointment?"
  );

  if (!confirmed) return;

  try {
    setActionLoading(true);
    setActionError("");
    setActionMessage("");

    const result = await cancelMyAppointment(
      selectedAppointment.id
    );

    setSelectedAppointment(result.appointment);

    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === result.appointment.id
          ? result.appointment
          : appointment
      )
    );

    setActionMessage("Appointment cancelled successfully.");
  } catch (err) {
    setActionError(err.message);
  } finally {
    setActionLoading(false);
  }
};

// Reschedule customer appointment
const handleRescheduleAppointment = async (event) => {
  event.preventDefault();

  try {
    setActionLoading(true);
    setActionError("");
    setActionMessage("");

    const result = await rescheduleMyAppointment(
      selectedAppointment.id,
      rescheduleDate,
      rescheduleTime
    );

    setSelectedAppointment(result.appointment);

    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === result.appointment.id
          ? result.appointment
          : appointment
      )
    );

    setShowReschedule(false);
    setActionMessage("Appointment rescheduled successfully.");
  } catch (err) {
    setActionError(err.message);
  } finally {
    setActionLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <main className="tracking-page">
        <div className="tracking-container">

          <div className="tracking-header">
            <div>
              <h1>
                {selectedAppointment
                  ? "Repair Details"
                  : "My Repair Appointments"}
              </h1>

              <p>
                {selectedAppointment
                  ? `Ticket FP-${selectedAppointment.id}`
                  : "View and track all your repair appointments."}
              </p>
            </div>

            {selectedAppointment && (
              <button
                type="button"
                className="tracking-back-button"
                onClick={() => setSelectedAppointment(null)}
              >
                ← Back to Appointments
              </button>
            )}
          </div>

          {loading && (
            <div className="tracking-card">
              <p>Loading your appointments...</p>
            </div>
          )}

          {error && (
            <div className="tracking-card" role="alert">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && !selectedAppointment &&
            appointments.length === 0 && (
              <div className="tracking-card">
                <h2>No appointments found</h2>
                <p>You have not booked any repair appointments yet.</p>
              </div>
            )}

          {/* Compact Appointment Cards */}
          {!loading && !error && !selectedAppointment &&
            appointments.length > 0 && (
              <div className="tracking-appointments-grid">
                {appointments.map((repair) => (
                  <button
                    type="button"
                    className="tracking-appointment-card"
                    key={repair.id}
                    onClick={() => setSelectedAppointment(repair)}
                  >
                    <div className="tracking-card-top">
                      <div>
                        <span className="tracking-ticket-label">
                          TICKET ID
                        </span>
                        <h2>FP-{repair.id}</h2>
                      </div>

                      <span
                        className={`tracking-badge ${repair.status}`}
                      >
                        {statusLabels[repair.status] || repair.status}
                      </span>
                    </div>

                    <div className="tracking-card-device">
                      <div className="tracking-device-icon">
                        <span>⌘</span>
                      </div>

                      <div>
                        <h3>{repair.brand_model}</h3>
                        <p>{repair.device_type}</p>
                      </div>
                    </div>

                    <div className="tracking-card-info">
                      <div>
                        <span>Appointment Date</span>
                        <strong>
                          {formatDate(repair.preferred_date)}
                        </strong>
                      </div>

                      <div>
                        <span>Appointment Time</span>
                        <strong>
                          {formatTime(repair.preferred_time)}
                        </strong>
                      </div>
                    </div>

                    <div className="tracking-card-footer">
                      <span>View Repair Details</span>
                      <span>→</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

          {/* Selected Appointment Details */}
          {!loading && !error && selectedAppointment && (
            <div className="tracking-grid">

              <section className="tracking-card">
                <h2>Repair Progress</h2>

                {selectedAppointment.status === "cancelled" ? (
                  <div className="tracking-detail-status">
                    This appointment has been cancelled.
                  </div>
                ) : (
                  <div className="tracking-timeline">
                    {repairSteps.map((step, index) => {
                      const currentIndex = repairSteps.findIndex(
                        (item) =>
                          item.status === selectedAppointment.status
                      );

                      const completed = index < currentIndex;
                      const current = index === currentIndex;

                      return (
                        <div
                          className={`tracking-step ${
                            completed
                              ? "completed"
                              : current
                              ? "current"
                              : "pending"
                          }`}
                          key={step.status}
                        >
                          <div className="tracking-step-marker">
                            {completed ||
                            (current &&
                              selectedAppointment.status === "completed")
                              ? "✓"
                              : ""}
                          </div>

                          <div className="tracking-step-content">
                            <h3>{step.title}</h3>

                            <span>
                              {completed || current
                                ? statusLabels[step.status]
                                : "Waiting"}
                            </span>

                            <p>{step.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="tracking-card tracking-details">
                <h2>Repair Details</h2>

                <div className="tracking-detail-status">
                  {statusLabels[selectedAppointment.status] ||
                    selectedAppointment.status}
                </div>

                <div className="tracking-detail-row">
                  <span>Ticket ID</span>
                  <strong>FP-{selectedAppointment.id}</strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Device</span>
                  <strong>{selectedAppointment.device_type}</strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Brand and Model</span>
                  <strong>{selectedAppointment.brand_model}</strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Problem</span>
                  <strong>
                    {selectedAppointment.problem_description}
                  </strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Technician</span>
                  <strong>
                    {selectedAppointment.technician_id
                      ? `Technician #${selectedAppointment.technician_id}`
                      : "Not assigned yet"}
                  </strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Appointment Date</span>
                  <strong>
                    {formatDate(selectedAppointment.preferred_date)}
                  </strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Appointment Time</span>
                  <strong>
                    {formatTime(selectedAppointment.preferred_time)}
                  </strong>
                </div>

                <div className="tracking-detail-row">
                  <span>Booked On</span>
                  <strong>
                    {formatDate(selectedAppointment.created_at)}
                  </strong>
                </div>

                {/* Customer Appointment Actions */}

                  {actionError && (
                  <p className="tracking-action-error" role="alert">
                    {actionError}
                  </p>
                )}

                {actionMessage && (
                  <p className="tracking-action-success" role="status">
                    {actionMessage}
                  </p>
                )}
                {["pending", "confirmed"].includes(
                  selectedAppointment.status
                ) && (
                  <div className="tracking-appointment-actions">
                    <h3>Manage Appointment</h3>

                    {!showReschedule && (
                      <div className="tracking-action-buttons">
                        <button
                          type="button"
                          className="tracking-secondary-button"
                          disabled={actionLoading}
                          onClick={() => {
                            setActionError("");
                            setActionMessage("");
                            setRescheduleDate(
                              selectedAppointment.preferred_date?.split("T")[0] || ""
                            );
                            setRescheduleTime(
                              selectedAppointment.preferred_time?.slice(0, 5) || ""
                            );
                            setShowReschedule(true);
                          }}
                        >
                          Reschedule
                        </button>

                        <button
                          type="button"
                          className="tracking-cancel-button"
                          disabled={actionLoading}
                          onClick={handleCancelAppointment}
                        >
                          {actionLoading ? "Please wait..." : "Cancel Appointment"}
                        </button>
                      </div>
                    )}

                    {showReschedule && (
                      <form
                        className="tracking-reschedule-form"
                        onSubmit={handleRescheduleAppointment}
                      >
                        <label htmlFor="reschedule-date">
                          New Appointment Date
                        </label>

                        <input
                          id="reschedule-date"
                          type="date"
                          min={new Date().toLocaleDateString("en-CA")}
                          value={rescheduleDate}
                          onChange={(event) =>
                            setRescheduleDate(event.target.value)
                          }
                          required
                        />

                        <label htmlFor="reschedule-time">
                          New Appointment Time
                        </label>

                        <select
                          id="reschedule-time"
                          value={rescheduleTime}
                          onChange={(event) =>
                            setRescheduleTime(event.target.value)
                          }
                          required
                        >
                          <option value="">Select a time</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="10:30">10:30 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:30">03:30 PM</option>
                          <option value="16:30">04:30 PM</option>
                        </select>

                        <div className="tracking-action-buttons">
                          <button
                            type="submit"
                            className="tracking-secondary-button"
                            disabled={actionLoading}
                          >
                            {actionLoading ? "Saving..." : "Save Changes"}
                          </button>

                          <button
                            type="button"
                            className="tracking-cancel-button"
                            disabled={actionLoading}
                            onClick={() => {
                              setShowReschedule(false);
                              setActionError("");
                            }}
                          >
                            Go Back
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {selectedAppointment.status === "completed" && (
                  <button
                    type="button"
                    className="tracking-feedback-button"
                    onClick={handleFeedback}
                  >
                    Leave Feedback
                  </button>
                )}
              </section>

            </div>
          )}

        </div>
      </main>
    </>
  );
}

export default RepairTracking;
