
import { useState } from "react";
import Navbar from "../components/layout/Navbar";

function MyJobs() {
  const [jobs] = useState([
    {
      id: "RP-1042",
      device: "Dell XPS 13",
      issue: "Battery drains in 40 minutes and the laptop gets hot.",
      due: "Due today",
    },
    {
      id: "RP-1045",
      device: "HP Pavilion",
      issue: "Cracked screen after a drop. 2 photos uploaded.",
      due: "Tomorrow",
    },
    {
      id: "RP-1047",
      device: "Lenovo T14",
      issue: "Won't boot. Suspected SSD failure.",
      due: "Thursday",
    },
  ]);

  const [selectedJob, setSelectedJob] = useState(jobs[0]);
  const [part, setPart] = useState("XPS 13 Battery");
  const [quantity, setQuantity] = useState("1");
  const [status, setStatus] = useState("Repairing");
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();

    if (!selectedJob || Number(quantity) < 1) {
      setMessage("Please enter a valid quantity.");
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

    setMessage(`Parts recorded successfully for ${selectedJob.id}.`);
    setQuantity("1");
  };

  return (
    <>
      <Navbar />

      <main className="my-jobs-page">
        <div className="my-jobs-container">
          <header className="my-jobs-header">
            <div>
              <h1>My Repair Queue</h1>
              <p>{jobs.length} jobs assigned to you today</p>
            </div>

            <span className="my-jobs-count">
              {jobs.length} Active Jobs
            </span>
          </header>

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
                      selectedJob.id === job.id ? "selected-job" : ""
                    }`}
                    onClick={() => {
                      setSelectedJob(job);
                      setMessage("");
                    }}
                  >
                    <div className="my-job-card-heading">
                      <strong>
                        {job.id} · {job.device}
                      </strong>
                      <span
                        className={`my-job-due ${
                          job.due === "Due today"
                            ? "due-today"
                            : job.due === "Tomorrow"
                              ? "due-tomorrow"
                              : "due-later"
                        }`}
                      >
                        {job.due}
                      </span>
                    </div>

                    <p>{job.issue}</p>
                    <span className="my-job-select">
                      {selectedJob.id === job.id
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
                <span>{selectedJob.id}</span>
              </div>

              <form onSubmit={handleSave} className="parts-form">
                <div className="parts-selected-job">
                  <small>Selected repair</small>
                  <strong>{selectedJob.device}</strong>
                  <p>{selectedJob.issue}</p>
                </div>

                <div className="my-jobs-form-group">
                  <label htmlFor="part">Part</label>
                  <select
                    id="part"
                    value={part}
                    onChange={(e) => setPart(e.target.value)}
                  >
                    <option value="XPS 13 Battery">XPS 13 Battery</option>
                    <option value="SSD 512GB">SSD 512GB</option>
                    <option value="Laptop RAM 8GB">Laptop RAM 8GB</option>
                    <option value="Laptop Screen">Laptop Screen</option>
                    <option value="Charging Port">Charging Port</option>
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
                  <label htmlFor="repairStatus">Update Repair Status</label>
                  <select
                    id="repairStatus"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="Received">Received</option>
                    <option value="Diagnosing">Diagnosing</option>
                    <option value="Repairing">Repairing</option>
                    <option value="Testing">Testing</option>
                    <option value="Ready for Pickup">Ready for Pickup</option>
                  </select>
                </div>

                <button type="submit" className="save-parts-button">
                  Save Parts Used
                </button>

                {message && (
                  <p className="parts-message" role="status">
                    {message}
                  </p>
                )}
              </form>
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
                      <strong>{record.jobId}</strong>
                      <p>{record.part} × {record.quantity}</p>
                    </div>
                    <span>{record.status}</span>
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

export default MyJobs;
