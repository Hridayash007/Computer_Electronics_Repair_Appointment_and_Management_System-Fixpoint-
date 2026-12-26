
import FeatureCard from "./FeatureCard";

function Features() {
  const features = [
    {
      number: "01",
      category: "BOOKING",
      title: "Easy Appointments",
      description:
        "Choose your device, explain the issue and request a repair appointment without unnecessary steps.",
    },
    {
      number: "02",
      category: "TRANSPARENCY",
      title: "Repair Tracking",
      description:
        "Keep track of your repair status and follow updates as your device moves through the service process.",
    },
    {
      number: "03",
      category: "MANAGEMENT",
      title: "Parts Management",
      description:
        "Help technicians and administrators manage spare parts and keep inventory information organised.",
    },
  ];

  return (
    <section className="features-section" id="features">
      <div className="section-heading">
        <span>BUILT AROUND YOUR REPAIR NEEDS</span>

        <h2>One Platform. Complete Repair Management.</h2>

        <p>
          The essential tools for organising computer and
          electronics repair services.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.number}
            number={feature.number}
            category={feature.category}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Features;
