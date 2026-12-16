
import { Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";

const technicianJobs = [
  {
    ticket: "RP-1042",
    device: "Dell XPS 13",
    issue: "Battery drains fast",
    due: "Today",
  },
  {
    ticket: "RP-1045",
    device: "HP Pavilion",
    issue: "Cracked screen",
    due: "Tomorrow",
  },
  {
    ticket: "RP-1047",
    device: "Lenovo T14",
    issue: "No boot, SSD",
    due: "Thursday",
  },
];

const jobProgress = [
  { ticket: "RP-1042", device: "Dell XPS 13", step: 80 },
  { ticket: "RP-1045", device: "HP Pavilion", step: 40 },
  { ticket: "RP-1047", device: "Lenovo T14", step: 20 },
];

const availableParts = [
  { name: "XPS 13 battery", quantity: "2 left" },
  { name: '15.6" FHD screen', quantity: "3 left" },
  { name: "512GB NVMe SSD", quantity: "9 left" },
];

function StatCard({ number, label }) {
  return (
    <div className="dashboard-stat-card">
      <h2>{number}</h2>
      <p>{label}</p>
    </div>
  );
}

function AccountDetails({ user }) {
  const createdAt = user.created_at
    ? new Date(user.created_at)
    : null;

  const formattedDate =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleString()
      : "Not available";

  return (
    <div className="dashboard-account-details">
      <div>
        <span>Account Role</span>
        <strong>Technician</strong>
      </div>

      <div>
        <span>Member Since</span>
        <strong>{formattedDate}</strong>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");

  return (
    <span className={`status-badge status-${className}`}>
      {status}
    </span>
  );
}

function TechnicianDashboardContent({ user }) {
  return (
    <>
      {/* Dashboard Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Technician Dashboard</h1>

          <p>
            Welcome back, {user.name || "Technician"}.
          </p>

          <AccountDetails user={user} />
        </div>

        <button
          type="button"
          className="dashboard-primary-button"
          onClick={() =>
            document.getElementById("parts")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          View available parts
        </button>
      </div>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">
        <StatCard number="3" label="Jobs assigned today" />
        <StatCard number="1" label="Due today" />
        <StatCard number="2" label="In progress" />
        <StatCard number="9" label="Completed this week" />
      </div>

      {/* Dashboard Main Content */}
      <div className="dashboard-grid technician-grid">

        {/* Assigned Jobs */}
        <section className="dashboard-panel" id="jobs">
          <div className="panel-heading">
            <h2>Assigned jobs</h2>
            <a href="#jobs">View all</a>
          </div>

          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Device</th>
                  <th>Issue</th>
                  <th>Due</th>
                </tr>
              </thead>

              <tbody>
                {technicianJobs.map((job) => (
                  <tr key={job.ticket}>
                    <td>{job.ticket}</td>
                    <td>{job.device}</td>
                    <td>{job.issue}</td>
                    <td>
                      <span className="job-due-date">
                        {job.due}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="dashboard-side-column">

          {/* Job Progress */}
          <section className="dashboard-panel">
            <h2>Job progress</h2>

            {jobProgress.map((job) => (
              <div
                className="job-progress-item"
                key={job.ticket}
              >
                <div className="job-progress-heading">
                  <strong>
                    {job.ticket} - {job.device}
                  </strong>

                  <span>
                    Step {job.step / 20} of 5
                  </span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${job.step}%` }}
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Available Inventory */}
          <section className="dashboard-panel" id="parts">
            <h2>Parts for my jobs</h2>

            <div className="parts-list">
              {availableParts.map((part) => (
                <div key={part.name}>
                  <span>{part.name}</span>
                  <StatusBadge status={part.quantity} />
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

function TechnicianDashboard() {
  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("fixpointUser")
    );
  } catch {
    user = null;
  }

  if (!user || user.role !== "technician") {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-container">
          <TechnicianDashboardContent user={user} />
        </div>
      </div>
    </Layout>
  );
}

export default TechnicianDashboard;
