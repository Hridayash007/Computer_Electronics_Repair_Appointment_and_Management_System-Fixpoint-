
import { useState } from "react";
import Navbar from "../components/layout/Navbar";

function AssignTechnicians() {
  const [jobs, setJobs] = useState([
    {
      id: "RP-1049",
      device: "Lenovo T14",
      issue: "Won't boot, suspected SSD failure",
      specialization: "Storage",
    },
    {
      id: "RP-1050",
      device: "iPhone 12",
      issue: "Charging port not working",
      specialization: "Mobile",
    },
    {
      id: "RP-1051",
      device: "HP Pavilion",
      issue: "Cracked screen after a drop",
      specialization: "Display",
    },
  ]);

  const [technicians] = useState([
    {
      id: 1,
      name: "Sita Rai",
      skills: "Laptops, storage and batteries",
      workload: "2 active jobs",
      availability: 65,
      specialization: ["Storage", "Battery", "Laptop"],
    },
    {
      id: 2,
      name: "Bikash Karki",
      skills: "Desktops, networking",
      workload: "2 active jobs",
      availability: 45,
      specialization: ["Desktop", "Networking"],
    },
    {
      id: 3,
      name: "Anita Gurung",
      skills: "Printers, tablets, screens",
      workload: "1 active job",
      availability: 85,
      specialization: ["Display", "Mobile", "Printer"],
    },
  ]);

  const [assignedJobs, setAssignedJobs] = useState([]);

  const handleAssign = (job, technician) => {
    setAssignedJobs((previous) => [
      ...previous,
      { ...job, technician: technician.name },
    ]);

    setJobs((previous) =>
      previous.filter((item) => item.id !== job.id)
    );
  };

  return (
    <>
      <Navbar />

      <main className="assign-page">
        <div className="assign-container">
          <div className="assign-heading">
            <div>
              <h1>Assign Technicians</h1>
              <p>
                Match each job to a technician by specialisation
                and availability.
              </p>
            </div>
            <span className="assign-count">
              {jobs.length} Unassigned Jobs
            </span>
          </div>

          <div className="assign-layout">
            {/* Unassigned Jobs */}
            <section className="assign-panel jobs-panel">
              <div className="panel-heading">
                <h2>Unassigned Jobs</h2>
                <span>{jobs.length}</span>
              </div>

              <div className="job-list">
                {jobs.length > 0 ? (
                  jobs.map((job) => (
                    <article className="assign-job-card" key={job.id}>
                      <div className="job-card-top">
                        <h3>
                          {job.id} · {job.device}
                        </h3>
                        <span className="job-status">Unassigned</span>
                      </div>

                      <p>{job.issue}</p>

                      <span className="specialization-tag">
                        Needs: {job.specialization}
                      </span>

                      <div className="job-assign-options">
                        {technicians.map((technician) => {
                          const canAssign = technician.specialization.some(
                            (skill) =>
                              skill.toLowerCase() ===
                              job.specialization.toLowerCase()
                          );

                          return (
                            <button
                              key={technician.id}
                              className="assign-button"
                              disabled={!canAssign}
                              title={
                                canAssign
                                  ? `Assign to ${technician.name}`
                                  : "Specialization does not match"
                              }
                              onClick={() =>
                                handleAssign(job, technician)
                              }
                            >
                              {technician.name}
                            </button>
                          );
                        })}
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="assign-empty">
                    <h3>All jobs assigned!</h3>
                    <p>There are no unassigned jobs remaining.</p>
                  </div>
                )}
              </div>
            </section>

            {/* Technicians */}
            <section className="assign-panel technicians-panel">
              <div className="panel-heading">
                <h2>Technicians</h2>
                <span>{technicians.length}</span>
              </div>

              <div className="technician-list">
                {technicians.map((technician) => (
                  <article
                    className="technician-card"
                    key={technician.id}
                  >
                    <div className="technician-info">
                      <h3>{technician.name}</h3>
                      <p>{technician.skills}</p>
                      <small>{technician.workload}</small>
                    </div>

                    <div className="technician-availability">
                      <div className="availability-track">
                        <div
                          className={`availability-fill ${
                            technician.availability < 50
                              ? "availability-low"
                              : ""
                          }`}
                          style={{
                            width: `${technician.availability}%`,
                          }}
                        />
                      </div>
                      <small>
                        {technician.availability}% availability
                      </small>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Assigned Jobs */}
          <section className="assigned-section">
            <div className="panel-heading">
              <h2>Recently Assigned</h2>
              <span>{assignedJobs.length}</span>
            </div>

            {assignedJobs.length === 0 ? (
              <p className="assigned-empty">
                Assigned jobs will appear here.
              </p>
            ) : (
              <div className="assigned-list">
                {assignedJobs.map((job) => (
                  <div className="assigned-item" key={job.id}>
                    <div>
                      <strong>{job.id} · {job.device}</strong>
                      <p>{job.issue}</p>
                    </div>
                    <span>{job.technician}</span>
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
