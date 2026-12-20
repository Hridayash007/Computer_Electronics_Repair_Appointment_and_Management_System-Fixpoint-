
import Navbar from "../components/layout/Navbar";

function RepairTracking() {
  const repair = {
    ticket: "RP-1042",
    device: "Dell XPS 13",
    issue: "Battery replacement",
    technician: "Sita Rai",
    booked: "Mon, 28 Sep, 10:30",
    estimated: "Wed, 7 Oct",
    status: "Repair in progress",
    parts: "Battery × 1",
  };

  const steps = [
    {
      title: "Appointment confirmed",
      date: "Mon, 28 Sep, 10:30",
      description: "Your repair appointment has been confirmed.",
      completed: true,
    },
    {
      title: "Device received",
      date: "Mon, 28 Sep, 10:42",
      description: "Your device has been received by FixPoint.",
      completed: true,
    },
    {
      title: "Diagnosis complete",
      date: "Wed, 7 Oct",
      description: "Battery health at 38%. Replacement advised.",
      completed: true,
    },
    {
      title: "Repair in progress",
      date: "Currently working",
      description: "New battery fitted. Running tests.",
      current: true,
    },
    {
      title: "Ready for pickup",
      date: "Waiting",
      description: "We will notify you when your device is ready.",
      completed: false,
    },
  ];

  const handleFeedback = () => {
    alert("Feedback feature will be available soon!");
  };

  return (
    <>
      <Navbar />

      <main className="tracking-page">
        <div className="tracking-container">

          {/* Page Header */}
          <div className="tracking-header">
            <div>
              <h1>Repair Status Tracking</h1>
              <p>
                Ticket #{repair.ticket} · {repair.device} · {repair.issue}
              </p>
            </div>

            <span className="tracking-status">
              {repair.status}
            </span>
          </div>

          {/* Main Content */}
          <div className="tracking-grid">

            {/* Progress Card */}
            <section className="tracking-card">
              <h2>Progress</h2>

              <div className="tracking-timeline">
                {steps.map((step, index) => (
                  <div
                    className={`tracking-step ${
                      step.current
                        ? "current"
                        : step.completed
                        ? "completed"
                        : "pending"
                    }`}
                    key={step.title}
                  >
                    <div className="tracking-step-marker">
                      {step.completed ? "✓" : ""}
                    </div>

                    <div className="tracking-step-content">
                      <h3>{step.title}</h3>
                      <span>{step.date}</span>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Repair Details Card */}
            <section className="tracking-card tracking-details">
              <h2>Repair Details</h2>

              <div className="tracking-detail-status">
                {repair.status}
              </div>

              <div className="tracking-detail-row">
                <span>Ticket ID</span>
                <strong>{repair.ticket}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Device</span>
                <strong>{repair.device}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Issue</span>
                <strong>{repair.issue}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Technician</span>
                <strong>{repair.technician}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Booked</span>
                <strong>{repair.booked}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Estimated ready</span>
                <strong>{repair.estimated}</strong>
              </div>

              <div className="tracking-detail-row">
                <span>Parts used</span>
                <strong>{repair.parts}</strong>
              </div>

              <button
                type="button"
                className="tracking-feedback-button"
                onClick={handleFeedback}
              >
                Leave feedback after pickup
              </button>
            </section>

          </div>
        </div>
      </main>
    </>
  );
}

export default RepairTracking;
