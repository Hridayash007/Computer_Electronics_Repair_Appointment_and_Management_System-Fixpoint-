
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
        <strong>Customer</strong>
      </div>

      <div>
        <span>Member Since</span>
        <strong>{formattedDate}</strong>
      </div>
    </div>
  );
}

function CustomerDashboardContent({ user }) {
  return (
    <>
      {/* Dashboard Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Customer Dashboard</h1>

          <p>
            Welcome back, {user.name || "Customer"}.
          </p>

          <AccountDetails user={user} />
        </div>

        <a
          href="#book-repair"
          className="dashboard-primary-button"
        >
          Book a repair
        </a>
      </div>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">
        <StatCard number="1" label="Active repair" />
        <StatCard number="1" label="Upcoming appointment" />
        <StatCard number="3" label="Completed repairs" />
        <StatCard number="1" label="Awaiting feedback" />
      </div>

      {/* Dashboard Main Content */}
      <div className="dashboard-grid customer-grid">

        {/* My Repairs */}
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

          {/* Repair Progress */}
          <section className="dashboard-panel">
            <div className="panel-heading">
              <h2>Repair progress</h2>
              <span className="panel-ticket">RP-1042</span>
            </div>

            <p className="progress-title">
              Repair in progress
            </p>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: "80%" }}
              />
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

          {/* Upcoming Appointment */}
          <section
            className="dashboard-panel"
            id="book-repair"
          >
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

            <button
              type="button"
              className="dashboard-secondary-button"
            >
              Reschedule
            </button>
          </section>

        </div>
      </div>
    </>
  );
}

function Dashboard() {
  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("fixpointUser")
    );
  } catch {
    user = null;
  }

  if (!user || user.role !== "customer") {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-container">
          <CustomerDashboardContent user={user} />
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
