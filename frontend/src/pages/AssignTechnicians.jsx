
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import {
  getAllAppointments,
  getTechnicians,
  assignTechnician,
} from "../services/appointment";

function AssignTechnicians() {
  const [appointments, setAppointments] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assigningId, setAssigningId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [appointmentData, technicianData] = await Promise.all([
        getAllAppointments(),
        getTechnicians(),
      ]);

      setAppointments(appointmentData.appointments || []);
      setTechnicians(technicianData.technicians || []);
    } catch (err) {
      setError(err.message || "Unable to load assignment data.");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (appointmentId, technicianId) => {
    try {
      setAssigningId(appointmentId);
      setError("");
      setMessage("");

      await assignTechnician(appointmentId, technicianId);

      setMessage(`Technician assigned successfully to appointment #${appointmentId}.`);

      await loadData();
    } catch (err) {
      setError(err.message || "Unable to assign technician.");
    } finally {
      setAssigningId(null);
    }
  };

  const unassignedAppointments = appointments.filter(
    (appointment) => !appointment.technician_id
  );

  const assignedAppointments = appointments.filter(
    (appointment) => appointment.technician_id
  );

  const getTechnicianName = (technicianId) => {
    const technician = technicians.find(
      (item) => item.id === technicianId
    );

    return technician?.name || "Unknown technician";
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="assign-page">
          <div className="assign-container">
            <p>Loading appointments and technicians...</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="assign-page">
        <div className="assign-container">
          <div className="assign-heading">
            <div>
              <h1>Assign Technicians</h1>
              <p>
                Assign registered technicians to customer repair appointments.
              </p>
            </div>

            <span className="assign-count">
              {unassignedAppointments.length} Unassigned Jobs
            </span>
          </div>

          {error && (
            <p className="parts-message" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="parts-message" role="status">
              {message}
            </p>
          )}

          <div className="assign-layout">
            <section className="assign-panel jobs-panel">
              <div className="panel-heading">
                <h2>Unassigned Jobs</h2>
                <span>{unassignedAppointments.length}</span>
              </div>

              <div className="job-list">
                {unassignedAppointments.length > 0 ? (
                  unassignedAppointments.map((appointment) => (
                    <article
                      className="assign-job-card"
                      key={appointment.id}
                    >
                      <div className="job-card-top">
                        <h3>
                          #{appointment.id} · {appointment.brand_model}
                        </h3>
                        <span className="job-status">Unassigned</span>
                      </div>

                      <p>
                        {appointment.problem_description}
                      </p>

                      <span className="specialization-tag">
                        {appointment.device_type}
                      </span>

                      <p>
                        Customer: {appointment.customer_name || "Customer"}
                      </p>

                      <p>
                        Date:{" "}
                        {String(appointment.preferred_date).slice(0, 10)}
                      </p>

                      <div className="job-assign-options">
                        {technicians.map((technician) => (
                          <button
                            type="button"
                            key={technician.id}
                            className="assign-button"
                            disabled={assigningId === appointment.id}
                            onClick={() =>
                              handleAssign(
                                appointment.id,
                                technician.id
                              )
                            }
                          >
                            {assigningId === appointment.id
                              ? "Assigning..."
                              : `Assign to ${technician.name}`}
                          </button>
                        ))}
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="assign-empty">
                    <h3>No unassigned appointments</h3>
                    <p>All current appointments have a technician assigned.</p>
                  </div>
                )}
              </div>
            </section>

            <section className="assign-panel technicians-panel">
              <div className="panel-heading">
                <h2>Registered Technicians</h2>
                <span>{technicians.length}</span>
              </div>

              <div className="technician-list">
                {technicians.length > 0 ? (
                  technicians.map((technician) => (
                    <article
                      className="technician-card"
                      key={technician.id}
                    >
                      <div className="technician-info">
                        <h3>{technician.name}</h3>
                        <p>{technician.email}</p>
                        <small>Technician ID: {technician.id}</small>
                      </div>
                    </article>
                  ))
                ) : (
                  <p>No registered technicians found.</p>
                )}
              </div>
            </section>
          </div>

          <section className="assigned-section">
            <div className="panel-heading">
              <h2>Assigned Appointments</h2>
              <span>{assignedAppointments.length}</span>
            </div>

            {assignedAppointments.length === 0 ? (
              <p className="assigned-empty">
                No appointments have been assigned yet.
              </p>
            ) : (
              <div className="assigned-list">
                {assignedAppointments.map((appointment) => (
                  <div className="assigned-item" key={appointment.id}>
                    <div>
                      <strong>
                        #{appointment.id} · {appointment.brand_model}
                      </strong>
                      <p>{appointment.problem_description}</p>
                      <small>
                        Customer: {appointment.customer_name}
                      </small>
                    </div>

                    <div>
                      <strong>
                        {getTechnicianName(appointment.technician_id)}
                      </strong>

                      <select
                        aria-label={`Reassign appointment ${appointment.id}`}
                        value={appointment.technician_id}
                        disabled={assigningId === appointment.id}
                        onChange={(e) =>
                          handleAssign(
                            appointment.id,
                            e.target.value
                          )
                        }
                      >
                        {technicians.map((technician) => (
                          <option
                            key={technician.id}
                            value={technician.id}
                          >
                            {technician.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default AssignTechnicians;
