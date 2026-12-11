
import FeatureCard from "./FeatureCard";

function Features() {
  const features = [
    {
      icon: "📅",
      title: "Easy Appointments",
      description:
        "Book repair appointments and let the repair team manage your service requests.",
    },
    {
      icon: "🔍",
      title: "Repair Tracking",
      description:
        "Follow your device repair progress and stay informed about repair updates.",
    },
    {
      icon: "⚙️",
      title: "Parts Management",
      description:
        "Help the repair team manage spare parts and monitor inventory availability.",
    },
  ];

  return (
    <section className="features-section" id="features">

      <div className="section-heading">
        <span>WHAT WE OFFER</span>

        <h2>Everything You Need</h2>

        <p>
          A simpler way to manage computer and electronics repairs.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>

    </section>
  );
}

export default Features;
