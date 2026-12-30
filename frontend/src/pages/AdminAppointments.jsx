
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import { getAllAppointments } from "../services/appointment";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllAppointments();
      setAppointments(data.appointments || []);
    } catch (err) {
      setError(err.message || "Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    const [year, month, day] = date.slice(0, 10).split("-");

    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "Not available";

    const [hours, minutes] = time.split(":");
    const hour = Number(hours);
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minutes} ${period}`;
  };

  const statusLabels = {
    pending: "Pending",
    confirmed: "Confirmed",
    received: "Received",
    diagnosing: "Diagnosing",
    in_progress: "In Progress",
    ready_for_pickup: "Ready for Pickup",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Confirmed", value: "confirmed" },
    { label: "In Progress", value: "in_progress" },
    { label: "Completed", value: "completed" },
    { label: "Cancelled", value: "cancelled" },
  ];

  const counts = {
    all: appointments.length,
    ...Object.fromEntries(
      filters
        .filter((filter) => filter.value !== "all")
        .map((filter) => [
          filter.value,
          appointments.filter(
            (item) => item.status === filter.value
          ).length,
        ])
    ),
  };

  const filteredAppointments =
    activeFilter === "all"
      ? appointments
      : appointments.filter(
          (item) => item.status === activeFilter
        );

  const attachments = Array.isArray(selectedAppointment?.attachments)
    ? selectedAppointment.attachments
    : [];

  return (
    <>
      <Navbar />

      <main className="admin-appointments-page">
        <div className="admin-appointments-container">

          <div className="appointments-header">
            <div>
              <h1>Appointments</h1>
              <p>
                Manage customer repair appointments and technician
                assignments.
              </p>
            </div>

            <div className="appointments-today">
              {appointments.length} Appointments
            </div>
          </div>

          <section className="appointments-summary">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.value}
                className={`appointment-filter ${
                  activeFilter === filter.value ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
                <span>{counts[filter.value]}</span>
              </button>
            ))}
          </section>

          <section className="appointments-table-card">
            <div className="appointments-table-header">
              <div>
                <h2>Appointment List</h2>
                <p>
                  Showing {filteredAppointments.length} appointments
                </p>
              </div>

              <button
                type="button"
                className="appointment-view-button"
                onClick={fetchAppointments}
                disabled={loading}
              >
                {loading ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            {loading ? (
              <div className="appointments-empty">
                Loading appointments...
              </div>
            ) : error ? (
              <div className="appointments-empty">
                <p>{error}</p>
                <button
                  type="button"
                  className="appointment-view-button"
                  onClick={fetchAppointments}
                >
                  Try Again
                </button>
              </div>
            ) : (
              <div className="appointments-table-wrapper">
                <table className="appointments-table">
                  <thead>
                    <tr>
                      <th>Appointment</th>
                      <th>Customer</th>
                      <th>Device and Issue</th>
                      <th>Status</th>
                      <th>Technician</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredAppointments.length > 0 ? (
                      filteredAppointments.map((appointment) => (
                        <tr key={appointment.id}>
                          <td>
                            <strong>
                              #{String(appointment.id).padStart(5, "0")}
                            </strong>
                            <small>
                              {formatDate(appointment.preferred_date)}
                            </small>
                            <small>
                              {formatTime(appointment.preferred_time)}
                            </small>
                          </td>

                          <td className="appointment-customer">
                            <strong>{appointment.customer_name}</strong>
                            <small>{appointment.customer_email}</small>
                          </td>

                          <td>
                            <strong>{appointment.brand_model}</strong>
                            <small>{appointment.device_type}</small>
                            <small>{appointment.problem_description}</small>
                          </td>

                          <td>
                            <span
                              className={`appointment-status ${
                                appointment.status.replaceAll("_", "-")
                              }`}
                            >
                              {statusLabels[appointment.status] ||
                                appointment.status}
                            </span>
                          </td>

                          <td>
                            {appointment.technician_name || "Unassigned"}
                          </td>

                          <td>
                            <button
                              type="button"
                              className="appointment-view-button"
                              onClick={() =>
                                setSelectedAppointment(appointment)
                              }
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="appointments-empty">
                          No appointments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {selectedAppointment && (
            <div
              className="appointment-modal-overlay"
              onClick={() => setSelectedAppointment(null)}
            >
              <div
                className="appointment-modal"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="appointment-modal-header">
                  <div>
                    <h2>Appointment Details</h2>
                    <p>
                      Appointment #
                      {String(selectedAppointment.id).padStart(5, "0")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedAppointment(null)}
                    className="appointment-modal-close"
                    aria-label="Close appointment details"
                  >
                    ×
                  </button>
                </div>

                <div className="appointment-modal-details">
                  <div>
                    <span>Customer</span>
                    <strong>{selectedAppointment.customer_name}</strong>
                  </div>

                  <div>
                    <span>Customer Email</span>
                    <strong>{selectedAppointment.customer_email}</strong>
                  </div>

                  <div>
                    <span>Appointment Date</span>
                    <strong>
                      {formatDate(selectedAppointment.preferred_date)}
                    </strong>
                  </div>

                  <div>
                    <span>Appointment Time</span>
                    <strong>
                      {formatTime(selectedAppointment.preferred_time)}
                    </strong>
                  </div>

                  <div>
                    <span>Device Type</span>
                    <strong>{selectedAppointment.device_type}</strong>
                  </div>

                  <div>
                    <span>Brand / Model</span>
                    <strong>{selectedAppointment.brand_model}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>
                      {statusLabels[selectedAppointment.status] ||
                        selectedAppointment.status}
                    </strong>
                  </div>

                  <div>
                    <span>Assigned Technician</span>
                    <strong>
                      {selectedAppointment.technician_name || "Unassigned"}
                    </strong>
                  </div>

                  <div>
                    <span>Problem Description</span>
                    <strong>
                      {selectedAppointment.problem_description}
                    </strong>
                  </div>
                </div>

                <section className="appointment-attachments">
                  <h3>Uploaded Attachments</h3>

                  {attachments.length === 0 ? (
                    <p>No attachments uploaded for this appointment.</p>
                  ) : (
                    <div className="appointment-attachment-list">
                      {attachments.map((file) => (
                        <div
                          className="appointment-attachment-item"
                          key={file.id}
                        >
                          {file.mime_type?.startsWith("image/") ? (
                            <div className="appointment-image-attachment">
                              <a
                                href={file.file_path}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={file.file_path}
                                  alt={file.original_name}
                                  loading="lazy"
                                />
                              </a>

                              <span>{file.original_name}</span>
                            </div>
                          ) : (
                            <div className="appointment-file-attachment">
                              <span>
                                {file.mime_type === "application/pdf"
                                  ? "PDF Document"
                                  : "Uploaded File"}
                              </span>

                              <a
                                href={file.file_path}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {file.original_name} ↗
                              </a>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <button
                  type="button"
                  className="appointment-modal-done"
                  onClick={() => setSelectedAppointment(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </div>
      </main>
    </>
  );
}

export default AdminAppointments;
