import MainLayout from '../layouts/MainLayout';
import '../css/global.css';
import '../css/about.css';

export default function AboutPage() {
  return (
    <MainLayout>
      <section className="about">
        <div className="container max-w-4xl mx-auto text-center fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-8">About Placement Predictor</h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Built with React & Vite, powered by Python ML model. Predicts placement probability using CGPA, internships, skills.
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold text-blue-600 mb-4">Our Mission</h2>
              <p>Help students prepare for placements with data-driven insights.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold text-purple-600 mb-4">Tech Stack</h2>
              <ul className="text-left space-y-2">
                <li>• React 19, Tailwind-inspired CSS</li>
                <li>• Vite, React Router</li>
                <li>• Python ML backend</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

