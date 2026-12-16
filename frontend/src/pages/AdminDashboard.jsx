
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";

const appointments = [
  {
    time: "09:00",
    customer: "Maya Thapa",
    device: "HP Pavilion",
    status: "Confirmed",
  },
  {
    time: "10:30",
    customer: "Aarav Shrestha",
    device: "Dell XPS 13",
    status: "In repair",
  },
  {
    time: "12:00",
    customer: "Nima Lama",
    device: "Lenovo T14",
    status: "Pending",
  },
  {
    time: "14:00",
    customer: "Rohan Karki",
    device: "iPhone 12",
    status: "Pending",
  },
  {
    time: "15:30",
    customer: "Sunita Rai",
    device: "Desktop PC",
    status: "Confirmed",
  },
];

const technicians = [
  { name: "Sita Rai", jobs: 4, capacity: 6 },
  { name: "Bikash Karki", jobs: 2, capacity: 6 },
  { name: "Anita Gurung", jobs: 5, capacity: 6 },
];

const lowStockParts = [
  { name: "XPS 13 battery", quantity: "2 left", level: "low" },
  { name: '15.6" FHD screen', quantity: "3 left", level: "low" },
  { name: "USB-C cable", quantity: "Out of stock", level: "out" },
];

function StatCard({ number, label, type }) {
  return (
    <div className="admin-stat-card">
      <h2 className={type === "warning" ? "stat-warning" : ""}>
        {number}
      </h2>
      <p>{label}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const statusClass = status.toLowerCase().replace(" ", "-");

  return (
    <span className={`admin-status ${statusClass}`}>
      {status}
    </span>
  );
}

function AdminDashboard() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Layout>
      <main className="admin-dashboard">

        {/* Dashboard Header */}
        <section className="admin-dashboard-header">
          <div>
            <span className="admin-page-label">
              FIXPOINT ADMINISTRATION
            </span>

            <h1>Dashboard</h1>
            <p>{today}</p>
          </div>

          <Link to="/appointments" className="admin-primary-btn">
            + New appointment
          </Link>
        </section>

        {/* Statistics */}
        <section className="admin-stats-grid">
          <StatCard number="14" label="Appointments today" />
          <StatCard number="9" label="Repairs in progress" />
          <StatCard number="31" label="Completed this week" />
          <StatCard
            number="3"
            label="Low-stock parts"
            type="warning"
          />
        </section>

        {/* Main Dashboard Content */}
        <section className="admin-dashboard-grid">

          {/* Appointments Table */}
          <div className="admin-panel appointments-panel">
            <div className="admin-panel-header">
              <div>
                <h2>Today's appointments</h2>
                <p>Overview of scheduled repair appointments</p>
              </div>

              <Link to="/appointments" className="admin-view-link">
                View all
              </Link>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Customer</th>
                    <th>Device</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment, index) => (
                    <tr key={index}>
                      <td>{appointment.time}</td>
                      <td>{appointment.customer}</td>
                      <td>{appointment.device}</td>
                      <td>
                        <StatusBadge status={appointment.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Side Panels */}
          <div className="admin-side-panels">

            {/* Technician Workload */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <h2>Technician workload</h2>
                  <p>Current assigned repair jobs</p>
                </div>
              </div>

              <div className="technician-list">
                {technicians.map((technician) => {
                  const percentage =
                    (technician.jobs / technician.capacity) * 100;

                  return (
                    <div
                      className="technician-item"
                      key={technician.name}
                    >
                      <div className="technician-info">
                        <strong>{technician.name}</strong>
                        <span>
                          {technician.jobs} of {technician.capacity} jobs
                        </span>
                      </div>

                      <div className="workload-track">
                        <div
                          className={`workload-fill ${
                            percentage >= 80
                              ? "workload-high"
                              : ""
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Low Stock Parts */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <h2>Low-stock parts</h2>
                  <p>Inventory items that need attention</p>
                </div>

                <Link to="/inventory" className="admin-view-link">
                  View
                </Link>
              </div>

              <div className="low-stock-list">
                {lowStockParts.map((part) => (
                  <div className="low-stock-item" key={part.name}>
                    <span>{part.name}</span>

                    <span
                      className={`stock-badge ${
                        part.level === "out" ? "stock-out" : ""
                      }`}
                    >
                      {part.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      </main>
    </Layout>
  );
}

export default AdminDashboard;
