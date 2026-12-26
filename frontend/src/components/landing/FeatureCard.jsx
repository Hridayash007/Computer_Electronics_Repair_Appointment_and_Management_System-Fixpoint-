
function FeatureCard({ number, category, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card-top">
        <span className="feature-number">{number}</span>
        <span className="feature-category">{category}</span>
      </div>

      <div className="feature-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="feature-card-bottom">
        <span>FIXPOINT SERVICE</span>
        <span className="feature-card-line"></span>
      </div>
    </article>
  );
}

export default FeatureCard;
