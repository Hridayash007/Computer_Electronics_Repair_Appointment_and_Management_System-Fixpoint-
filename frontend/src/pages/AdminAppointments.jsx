
import { useState } from "react";
import Navbar from "../components/layout/Navbar";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      time: "09:00",
      customer: "Maya Thapa",
      device: "HP Pavilion",
      issue: "Screen replacement",
      status: "Confirmed",
      technician: "Sita Rai",
    },
    {
      id: 2,
      time: "10:30",
      customer: "Aarav Shrestha",
      device: "Dell XPS 13",
      issue: "Battery replacement",
      status: "In repair",
      technician: "Sita Rai",
    },
    {
      id: 3,
      time: "12:00",
      customer: "Nima Lama",
      device: "Lenovo T14",
      issue: "No boot",
      status: "Pending",
      technician: "Unassigned",
    },
    {
      id: 4,
      time: "14:00",
      customer: "Rohan Karki",
      device: "iPhone 12",
      issue: "Charging port",
      status: "Pending",
      technician: "Unassigned",
    },
    {
      id: 5,
      time: "15:30",
      customer: "Sunita Rai",
      device: "Desktop PC",
      issue: "Slow performance",
      status: "Completed",
      technician: "Bikash K.",
    },
  ]);

  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const filters = ["All", "Pending", "Confirmed", "Completed"];

  const counts = {
    All: appointments.length,
    Pending: appointments.filter(
      (item) => item.status === "Pending"
    ).length,
    Confirmed: appointments.filter(
      (item) => item.status === "Confirmed"
    ).length,
    Completed: appointments.filter(
      (item) => item.status === "Completed"
    ).length,
  };

  const filteredAppointments =
    activeFilter === "All"
      ? appointments
      : appointments.filter(
          (item) => item.status === activeFilter
        );

  const handleConfirm = (id) => {
    setAppointments((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Confirmed",
              technician:
                item.technician === "Unassigned"
                  ? "Sita Rai"
                  : item.technician,
            }
          : item
      )
    );
  };

  const handleReassign = (id) => {
    setAppointments((previous) =>
      previous.map((item) => {
        if (item.id !== id) return item;

        const nextTechnician =
          item.technician === "Sita Rai"
            ? "Bikash K."
            : "Sita Rai";

        return {
          ...item,
          technician: nextTechnician,
        };
      })
    );
  };

  return (
    <>
      <Navbar />

      <main className="admin-appointments-page">
        <div className="admin-appointments-container">

          {/* Page Header */}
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

          {/* Statistics and Filters */}
          <section className="appointments-summary">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`appointment-filter ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                <span>{counts[filter]}</span>
              </button>
            ))}
          </section>

          {/* Appointments Table */}
          <section className="appointments-table-card">
            <div className="appointments-table-header">
              <div>
                <h2>Appointment List</h2>
                <p>
                  Showing {filteredAppointments.length} appointments
                </p>
              </div>
            </div>

            <div className="appointments-table-wrapper">
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>Time</th>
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
                        <td>{appointment.time}</td>

                        <td className="appointment-customer">
                          {appointment.customer}
                        </td>

                        <td>
                          <strong>{appointment.device}</strong>
                          <small>{appointment.issue}</small>
                        </td>

                        <td>
                          <span
                            className={`appointment-status ${
                              appointment.status
                                .toLowerCase()
                                .replace(" ", "-")
                            }`}
                          >
                            {appointment.status}
                          </span>
                        </td>

                        <td>{appointment.technician}</td>

                        <td>
                          <div className="appointment-actions">
                            {appointment.status === "Pending" ? (
                              <button
                                type="button"
                                className="appointment-action-link"
                                onClick={() =>
                                  handleConfirm(appointment.id)
                                }
                              >
                                Confirm & assign
                              </button>
                            ) : appointment.status !== "Completed" ? (
                              <button
                                type="button"
                                className="appointment-action-link"
                                onClick={() =>
                                  handleReassign(appointment.id)
                                }
                              >
                                Reassign
                              </button>
                            ) : (
                              <span className="appointment-no-action">
                                —
                              </span>
                            )}

                            <button
                              type="button"
                              className="appointment-view-button"
                              onClick={() =>
                                setSelectedAppointment(appointment)
                              }
                            >
                              View ticket
                            </button>
                          </div>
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
          </section>

          {/* Appointment Details Modal */}
          {selectedAppointment && (
            <div
              className="appointment-modal-overlay"
              onClick={() => setSelectedAppointment(null)}
            >
              <div
                className="appointment-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="appointment-modal-header">
                  <div>
                    <h2>Appointment Details</h2>
                    <p>Ticket #RP-10{selectedAppointment.id}2</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedAppointment(null)}
                    className="appointment-modal-close"
                  >
                    ×
                  </button>
                </div>

                <div className="appointment-modal-details">
                  <div>
                    <span>Customer</span>
                    <strong>{selectedAppointment.customer}</strong>
                  </div>

                  <div>
                    <span>Appointment Time</span>
                    <strong>{selectedAppointment.time}</strong>
                  </div>

                  <div>
                    <span>Device</span>
                    <strong>{selectedAppointment.device}</strong>
                  </div>

                  <div>
                    <span>Issue</span>
                    <strong>{selectedAppointment.issue}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>{selectedAppointment.status}</strong>
                  </div>

                  <div>
                    <span>Technician</span>
                    <strong>{selectedAppointment.technician}</strong>
                  </div>
                </div>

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
