const features = [
  {
    icon: '📊',
    title: 'Accurate Predictions',
    description: 'ML model trained on 200+ student records'
  },
  {
    icon: '⚡',
    title: 'Instant Results',
    description: 'Get predictions in under 2 seconds'
  },
  {
    icon: '📱',
    title: 'Mobile Friendly',
    description: 'Works perfectly on all devices'
  }
];

const Features = () => {
  return (
    <div className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card fade-in-up">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;

