
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import { getMyAppointments } from "../services/appointment";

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
          setError(err.message || "Unable to load your appointments.");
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

  return (
    <>
      <Navbar />

      <main className="tracking-page">
        <div className="tracking-container">

          <div className="tracking-header">
            <div>
              <h1>Repair Status Tracking</h1>
              <p>
                View your repair appointments and track their progress.
              </p>
            </div>
          </div>

          {loading && (
            <div className="tracking-card">
              <p>Loading your repair appointments...</p>
            </div>
          )}

          {error && (
            <div className="tracking-card" role="alert">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && appointments.length === 0 && (
            <div className="tracking-card">
              <h2>No appointments found</h2>
              <p>
                You have not booked any repair appointments yet.
              </p>
            </div>
          )}

          {!loading && !error && appointments.map((repair) => {
            const currentIndex = repairSteps.findIndex(
              (step) => step.status === repair.status
            );

            const cancelled = repair.status === "cancelled";

            return (
              <div className="tracking-grid" key={repair.id}>

                {/* Progress Card */}
                <section className="tracking-card">
                  <h2>Progress</h2>

                  {cancelled ? (
                    <div className="tracking-detail-status">
                      This appointment has been cancelled.
                    </div>
                  ) : (
                    <div className="tracking-timeline">
                      {repairSteps.map((step, index) => {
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
                              {completed || (
                                current && repair.status === "completed"
                              )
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

                {/* Repair Details Card */}
                <section className="tracking-card tracking-details">
                  <h2>Repair Details</h2>

                  <div className="tracking-detail-status">
                    {statusLabels[repair.status] || repair.status}
                  </div>

                  <div className="tracking-detail-row">
                    <span>Ticket ID</span>
                    <strong>FP-{repair.id}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Device</span>
                    <strong>{repair.device_type}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Brand and Model</span>
                    <strong>{repair.brand_model}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Problem</span>
                    <strong>{repair.problem_description}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Technician</span>
                    <strong>
                      {repair.technician_id
                        ? `Technician #${repair.technician_id}`
                        : "Not assigned yet"}
                    </strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Appointment Date</span>
                    <strong>{formatDate(repair.preferred_date)}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Appointment Time</span>
                    <strong>{formatTime(repair.preferred_time)}</strong>
                  </div>

                  <div className="tracking-detail-row">
                    <span>Booked On</span>
                    <strong>{formatDate(repair.created_at)}</strong>
                  </div>

                  {repair.status === "completed" && (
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
            );
          })}

        </div>
      </main>
    </>
  );
}

export default RepairTracking;
