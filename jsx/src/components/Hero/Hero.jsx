const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title fade-in-up">Predict Your Placement Chances</h1>
        <p className="hero-subtitle fade-in-up">AI-powered prediction using your academic records in seconds.</p>
        <div className="hero-buttons fade-in-up">
          <a href="/predict" className="button button-primary">Start Predicting</a>
          <a href="/about" className="button button-secondary">Learn More</a>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-graphic"></div>
      </div>
    </div>
  );
};

export default Hero;

