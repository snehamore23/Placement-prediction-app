const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="container">
        <h1 className="about-title">About Student Placement Predictor</h1>
        <p className="about-text">
          This application uses machine learning to predict student placement chances based on academic performance, 
          work experience, entrance test scores, specialization, and MBA percentages. Built with React and Vite.
        </p>
        <div className="features-list">
          <h2>Features</h2>
          <ul>
            <li>Accurate ML predictions</li>
            <li>Responsive design</li>
            <li>Fast Vite builds</li>
            <li>Form validation</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

