
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import {
  getMyJobs,
  updateMyJobStatus,
} from "../services/appointment";

const STATUS_TRANSITIONS = {
  pending: ["received"],
  received: ["diagnosing"],
  diagnosing: ["in_progress"],
  in_progress: ["ready_for_pickup"],
  ready_for_pickup: ["completed"],
  completed: [],
};

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [part, setPart] = useState("SSD 512GB");
  const [quantity, setQuantity] = useState("1");
  const [status, setStatus] = useState("Repairing");
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  const [nextStatus, setNextStatus] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    try {
      setLoading(true);
      setError("");

      const response = await getMyJobs();
      const assignedJobs = response.appointments || [];

      setJobs(assignedJobs);
      setSelectedJob(assignedJobs[0] || null);

      return assignedJobs;
    } catch (err) {
      setError(err.message || "Failed to load assigned jobs.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate() {
  if (!selectedJob || !nextStatus) {
    setStatusMessage("Please select the next repair status.");
    return;
  }

  try {
    setUpdatingStatus(true);
    setStatusMessage("");

    const response = await updateMyJobStatus(
      selectedJob.id,
      nextStatus
    );

    const updatedAppointment = response.appointment;

    const refreshedJobs = (await loadJobs()) || [];

    const refreshedAppointment = refreshedJobs.find(
      (job) => job.id === updatedAppointment.id
    );

    setSelectedJob(refreshedAppointment || updatedAppointment);
    setNextStatus("");

    setStatusMessage(
      response.message || "Repair status updated successfully."
    );
  } catch (err) {
    setStatusMessage(
      err.message || "Failed to update repair status."
    );
  } finally {
    setUpdatingStatus(false);
  }
}

  function handleSave(e) {
    e.preventDefault();

    if (!selectedJob || Number(quantity) < 1) {
      setMessage("Please select a job and enter a valid quantity.");
      return;
    }

    setRecords((previous) => [
      ...previous,
      {
        jobId: selectedJob.id,
        part,
        quantity: Number(quantity),
        status,
      },
    ]);

    setMessage(`Parts recorded for appointment #${selectedJob.id}.`);
    setQuantity("1");
  }

  function formatDate(date) {
    if (!date) return "Not specified";
    return String(date).slice(0, 10);
  }

  function formatStatus(status) {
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

  return statusLabels[status] || status || "Unknown";
}

function getNextStatuses(currentStatus) {
  return STATUS_TRANSITIONS[currentStatus] || [];
}

  return (
    <>
      <Navbar />

      <main className="my-jobs-page">
        <div className="my-jobs-container">
          <header className="my-jobs-header">
            <div>
              <h1>My Repair Queue</h1>
              <p>{jobs.length} appointments assigned to you</p>
            </div>

            <span className="my-jobs-count">
              {jobs.length} Assigned Jobs
            </span>
          </header>

          {loading && <p>Loading your assigned jobs...</p>}

          {error && (
            <p className="parts-message" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && jobs.length === 0 && (
            <section className="my-jobs-panel">
              <h2>No Assigned Jobs</h2>
              <p>You currently have no appointments assigned to you.</p>
            </section>
          )}

          {!loading && !error && jobs.length > 0 && (
            <>
              <div className="my-jobs-layout">
                {/* Assigned Jobs */}
                <section className="my-jobs-panel">
                  <div className="my-jobs-panel-heading">
                    <h2>Assigned Jobs</h2>
                    <span>{jobs.length}</span>
                  </div>

                  <div className="my-jobs-list">
                    {jobs.map((job) => (
                      <button
                        type="button"
                        key={job.id}
                        className={`my-job-card ${
                          selectedJob?.id === job.id
                            ? "selected-job"
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedJob(job);
                          setMessage("");
                        }}
                      >
                        <div className="my-job-card-heading">
                          <strong>
                            #{job.id} · {job.device_type} - {job.brand_model}
                          </strong>

                          <span className="my-job-due">
                          {formatStatus(job.status)}
                        </span>
                        </div>

                        <p>{job.problem_description}</p>

                        <p>
                          <strong>Customer:</strong>{" "}
                          {job.customer_name}
                        </p>

                        <p>
                          <strong>Customer Email:</strong>{" "}
                          {job.customer_email}
                        </p>

                        <p>
                          <strong>Preferred Date:</strong>{" "}
                          {formatDate(job.preferred_date)}
                        </p>

                        <p>
                          <strong>Preferred Time:</strong>{" "}
                          {job.preferred_time}
                        </p>

                        <p>
                          <strong>Attachments:</strong>{" "}
                          {job.attachments?.length || 0}
                        </p>

                        <span className="my-job-select">
                          {selectedJob?.id === job.id
                            ? "Selected job"
                            : "Select job"}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Record Parts Used */}
                <section className="my-jobs-panel parts-panel">
                  <div className="my-jobs-panel-heading">
                    <h2>Record Parts Used</h2>
                    <span>
                      {selectedJob ? `#${selectedJob.id}` : "No job selected"}
                    </span>
                  </div>

                  {selectedJob && (
                    <form
                      onSubmit={handleSave}
                      className="parts-form"
                    >
                      <div className="parts-selected-job">
                        <small>Selected repair</small>

                        <p>
                          <strong>Current Status:</strong>{" "}
                          {formatStatus(selectedJob.status)}
                        </p>

                        <p>{selectedJob.problem_description}</p>
                      </div>

                      <div className="my-jobs-form-group">
                        <label htmlFor="part">Part</label>

                        <select
                          id="part"
                          value={part}
                          onChange={(e) => setPart(e.target.value)}
                        >
                          <option value="SSD 512GB">SSD 512GB</option>
                          <option value="Laptop RAM 8GB">
                            Laptop RAM 8GB
                          </option>
                          <option value="Laptop Screen">
                            Laptop Screen
                          </option>
                          <option value="Charging Port">
                            Charging Port
                          </option>
                          <option value="Keyboard">Keyboard</option>
                        </select>
                      </div>

                      <div className="my-jobs-form-group">
                        <label htmlFor="quantity">Quantity</label>

                        <input
                          id="quantity"
                          type="number"
                          min="1"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          required
                        />
                      </div>

                      <div className="my-jobs-form-group">
                        <label htmlFor="repairStatus">
                          Update Repair Status
                        </label>

                        <select
                          id="repairStatus"
                          value={nextStatus}
                          onChange={(e) => {
                            setNextStatus(e.target.value);
                            setStatusMessage("");
                          }}
                          disabled={updatingStatus}
                        >
                          <option value="">Select next status</option>

                          {getNextStatuses(selectedJob.status).map((availableStatus) => (
                            <option key={availableStatus} value={availableStatus}>
                              {formatStatus(availableStatus)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="save-parts-button"
                      >
                        Save Parts Used
                      </button>

                      <button
                        type="button"
                        className="save-parts-button"
                        onClick={handleStatusUpdate}
                        disabled={!nextStatus || updatingStatus}
                      >
                        {updatingStatus ? "Updating Status..." : "Update Repair Status"}
                      </button>

                      {statusMessage && (
                        <p className="parts-message" role="status">
                          {statusMessage}
                        </p>
                      )}

                      {message && (
                        <p className="parts-message" role="status">
                          {message}
                        </p>
                      )}
                    </form>
                  )}
                </section>
              </div>

              {/* Recent Parts Records */}
              <section className="my-jobs-panel recent-parts-panel">
                <div className="my-jobs-panel-heading">
                  <h2>Recently Recorded Parts</h2>
                  <span>{records.length}</span>
                </div>

                {records.length === 0 ? (
                  <p className="no-parts-records">
                    No parts have been recorded yet.
                  </p>
                ) : (
                  <div className="parts-record-list">
                    {records.map((record, index) => (
                      <div className="parts-record-item" key={index}>
                        <div>
                          <strong>Appointment #{record.jobId}</strong>
                          <p>
                            {record.part} × {record.quantity}
                          </p>
                        </div>

                        <span>{record.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default MyJobs;
