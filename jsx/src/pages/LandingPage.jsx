import { Link } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import Features from '../components/Features/Features';

const LandingPage = () => {
  return (
    <>
      <section className="hero-section">
        <Hero />
      </section>
      <section className="features-section">
        <Features />
      </section>
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to predict your placement chances?</h2>
          <Link to="/predict" className="cta-button">Predict Now</Link>
        </div>
      </section>
    </>
  );
};

export default LandingPage;

