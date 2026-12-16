
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";


const sections = [
  {
    title: "1. Acceptance of Terms",
    content: (
      <>
        By accessing or using FixPoint, you agree to comply with these Terms
        and Conditions. If you do not agree with any part of these terms,
        please do not use the platform.
      </>
    ),
  },
  {
    title: "2. About FixPoint",
    content: (
      <>
        FixPoint is a computer and electronics repair appointment platform
        designed to connect customers with repair technicians. The platform
        allows customers to request repair appointments, track repair
        progress, and receive updates about their devices.
      </>
    ),
  },
  {
    title: "3. User Accounts",
    content: (
      <>
        Users must provide accurate and complete information when creating
        an account. You are responsible for maintaining the confidentiality
        of your login credentials and for activities performed through your
        account. You must notify the administrator if you become aware of
        unauthorized account access.
      </>
    ),
  },
  {
    title: "4. Customer Responsibilities",
    content: (
      <>
        Customers agree to provide accurate device information, describe
        repair problems honestly, attend scheduled appointments, and
        communicate respectfully with technicians. Customers should back up
        important personal data before submitting a device for repair.
      </>
    ),
  },
  {
    title: "5. Appointment Booking",
    content: (
      <>
        Customers may submit repair appointment requests through FixPoint.
        Submitting a request does not automatically guarantee an appointment.
        Appointments are subject to availability and confirmation by the
        repair service. Customers should check their appointment details
        before attending.
      </>
    ),
  },
  {
    title: "6. Repair Services and Estimates",
    content: (
      <>
        Repair assessments and estimated costs may change after a technician
        examines the device. Any additional work or changes to the estimated
        cost should be communicated to the customer for approval before
        proceeding.
      </>
    ),
  },
  {
    title: "7. Technicians",
    content: (
      <>
        Technicians are expected to provide accurate repair updates, handle
        customer devices responsibly, record repair progress, and use
        appropriate replacement parts. Technicians must only access customer
        information when necessary to perform authorized repair work.
      </>
    ),
  },
  {
    title: "8. Payments and Replacement Parts",
    content: (
      <>
        Any applicable repair charges and replacement-part costs should be
        communicated to the customer before the relevant work is approved.
        The availability of replacement parts may affect repair timelines.
        Payment methods and applicable charges should be confirmed by the
        repair service.
      </>
    ),
  },
  {
    title: "9. Cancellations and Delays",
    content: (
      <>
        Customers should inform the repair service if they need to cancel or
        reschedule an appointment. Repair timelines may be affected by
        technical issues, parts availability, or other unexpected
        circumstances. The service should communicate significant delays
        to affected customers.
      </>
    ),
  },
  {
    title: "10. Device Data and Privacy",
    content: (
      <>
        Customers are encouraged to back up their data before handing over
        a device. FixPoint users must handle personal information responsibly.
        Information collected through the platform should only be used for
        legitimate service-related purposes and handled according to the
        platform's Privacy Policy.
      </>
    ),
  },
  {
    title: "11. Prohibited Activities",
    content: (
      <>
        Users must not provide false information, misuse the platform,
        attempt unauthorized access, interfere with system operations, or
        use FixPoint for unlawful activities.
      </>
    ),
  },
  {
    title: "12. Limitation of Responsibility",
    content: (
      <>
        FixPoint should not be used as a substitute for a written repair
        agreement. The platform's availability, appointment information,
        and repair-status updates may occasionally be affected by technical
        issues. Any repair guarantees, warranties, or liability arrangements
        must be confirmed separately in writing by the repair service.
      </>
    ),
  },
  {
    title: "13. Changes to These Terms",
    content: (
      <>
        FixPoint may update these Terms and Conditions when necessary.
        Updated terms will be published on this page. Continued use of the
        platform after an update means that users acknowledge the revised
        terms.
      </>
    ),
  },
  {
    title: "14. Contact Information",
    content: (
      <>
        If you have questions about these Terms and Conditions, please
        contact the FixPoint administration team through the contact
        information provided on the platform.
      </>
    ),
  },
];

function Terms() {
  return (
    <Layout>
      <main className="terms-page">
        <section className="terms-hero">
          <span className="terms-label">FIXPOINT • LEGAL</span>
          <h1>Terms & Conditions</h1>
          <p>
            Please read these terms carefully before using FixPoint's
            computer and electronics repair appointment services.
          </p>
          <div className="terms-meta">
            <span>Last updated: December 13, 2026</span>
            <span>Applies to all FixPoint users</span>
          </div>
        </section>

        <div className="terms-layout">
          <aside className="terms-sidebar">
            <h3>On this page</h3>
            <nav aria-label="Terms sections">
              {sections.map((section, index) => (
                <a key={section.title} href={`#terms-${index + 1}`}>
                  {section.title}
                </a>
              ))}
            </nav>
            <Link to="/" className="terms-home-link">
              ← Back to Home
            </Link>
          </aside>

          <article className="terms-content">
            <div className="terms-introduction">
              <h2>Welcome to FixPoint</h2>
              <p>
                These Terms and Conditions explain the rules and
                responsibilities that apply when using FixPoint. They are
                intended to help customers, technicians, and administrators
                understand their responsibilities when using the platform.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                className="terms-section"
                id={`terms-${index + 1}`}
                key={section.title}
              >
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </section>
            ))}

            <div className="terms-footer">
              <h3>Thank you for choosing FixPoint.</h3>
              <p>
                We appreciate your trust in our platform and encourage
                responsible use of our repair appointment services.
              </p>
              <Link to="/" className="terms-button">
                Back to Home
              </Link>
            </div>
          </article>
        </div>
      </main>
    </Layout>
  );
}

export default Terms;
