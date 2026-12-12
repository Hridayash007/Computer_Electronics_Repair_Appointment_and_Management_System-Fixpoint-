
import { Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";

const customerRepairs = [
  {
    ticket: "RP-1042",
    device: "Dell XPS 13",
    issue: "Battery replacement",
    status: "In repair",
  },
  {
    ticket: "RP-1049",
    device: "HP Pavilion",
    issue: "Screen replacement",
    status: "Pending",
  },
  {
    ticket: "RP-1031",
    device: "iPhone 12",
    issue: "Charging port",
    status: "Completed",
  },
  {
    ticket: "RP-1020",
    device: "Desktop PC",
    issue: "Slow performance",
    status: "Completed",
  },
];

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

function StatCard({ number, label }) {
  return (
    <div className="dashboard-stat-card">
      <h2>{number}</h2>
      <p>{label}</p>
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

// User account information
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
        <strong>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </strong>
      </div>

      <div>
        <span>Member Since</span>
        <strong>{formattedDate}</strong>
      </div>
    </div>
  );
}

// Customer Dashboard
function CustomerDashboard({ user }) {
  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>

          <p>Welcome back, {user.name || "Customer"}.</p>

          <AccountDetails user={user} />
        </div>

        <a href="#book-repair" className="dashboard-primary-button">
          Book a repair
        </a>
      </div>

      <div className="dashboard-stats">
        <StatCard number="1" label="Active repair" />
        <StatCard number="1" label="Upcoming appointment" />
        <StatCard number="3" label="Completed repairs" />
        <StatCard number="1" label="Awaiting feedback" />
      </div>

      <div className="dashboard-grid customer-grid">
        <section className="dashboard-panel" id="repairs">
          <div className="panel-heading">
            <h2>My repairs</h2>
            <a href="#repairs">View all</a>
          </div>

          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Device</th>
                  <th>Issue</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {customerRepairs.map((repair) => (
                  <tr key={repair.ticket}>
                    <td>{repair.ticket}</td>
                    <td>{repair.device}</td>
                    <td>{repair.issue}</td>
                    <td>
                      <StatusBadge status={repair.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="dashboard-side-column">
          <section className="dashboard-panel">
            <div className="panel-heading">
              <h2>Repair progress</h2>
              <span className="panel-ticket">RP-1042</span>
            </div>

            <p className="progress-title">Repair in progress</p>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: "80%" }} />
            </div>

            <div className="progress-details">
              <span>Step 4 of 5</span>
              <span>80%</span>
            </div>

            <div className="panel-information">
              <span>Next step</span>
              <strong>Ready for pickup</strong>
            </div>

            <div className="panel-information">
              <span>Estimated ready</span>
              <strong>Wed, 7 Oct</strong>
            </div>
          </section>

          <section className="dashboard-panel" id="book-repair">
            <h2>Upcoming appointment</h2>

            <div className="appointment-details">
              <span>Date</span>
              <strong>Thu, 8 Oct 2026</strong>

              <span>Time</span>
              <strong>10:30 AM</strong>

              <span>Device</span>
              <strong>Dell XPS 13</strong>

              <span>Issue</span>
              <strong>Battery replacement</strong>
            </div>

            <button type="button" className="dashboard-secondary-button">
              Reschedule
            </button>
          </section>
        </div>
      </div>
    </>
  );
}

// Technician Dashboard
function TechnicianDashboard({ user }) {
  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>

          <p>Welcome back, {user.name || "Technician"}.</p>

          <AccountDetails user={user} />
        </div>

        <button type="button" className="dashboard-primary-button">
          Record parts used
        </button>
      </div>

      <div className="dashboard-stats">
        <StatCard number="3" label="Jobs assigned today" />
        <StatCard number="1" label="Due today" />
        <StatCard number="2" label="In progress" />
        <StatCard number="9" label="Completed this week" />
      </div>

      <div className="dashboard-grid technician-grid">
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
                      <StatusBadge status={job.due} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="dashboard-side-column">
          <section className="dashboard-panel">
            <h2>Job progress</h2>

            {[
              { ticket: "RP-1042", device: "Dell XPS 13", step: 80 },
              { ticket: "RP-1045", device: "HP Pavilion", step: 40 },
              { ticket: "RP-1047", device: "Lenovo T14", step: 20 },
            ].map((job) => (
              <div className="job-progress-item" key={job.ticket}>
                <div className="job-progress-heading">
                  <strong>
                    {job.ticket} - {job.device}
                  </strong>
                  <span>Step {job.step / 20} of 5</span>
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

          <section className="dashboard-panel" id="parts">
            <h2>Parts for my jobs</h2>

            <div className="parts-list">
              <div>
                <span>XPS 13 battery</span>
                <StatusBadge status="2 left" />
              </div>

              <div>
                <span>15.6" FHD screen</span>
                <StatusBadge status="3 left" />
              </div>

              <div>
                <span>512GB NVMe SSD</span>
                <StatusBadge status="9 left" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

// Main Dashboard
function Dashboard() {
  const storedUser = sessionStorage.getItem("fixpointUser");

  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(storedUser);
  } catch {
    sessionStorage.removeItem("fixpointUser");
    return <Navigate to="/login" replace />;
  }

  if (!user || !["customer", "technician"].includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-container">
          {user.role === "technician" ? (
            <TechnicianDashboard user={user} />
          ) : (
            <CustomerDashboard user={user} />
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
