import Card from '../UI/Card';
import Button from '../UI/Button';
import '../../css/features.css';
import '../../css/global.css';

const features = [
  { title: '95% Accuracy', icon: '📊', desc: 'Powered by advanced ML models trained on 10k+ placement data.' },
  { title: 'Instant Results', icon: '⚡', desc: 'Get prediction in seconds with simple inputs.' },
  { title: 'Mobile Friendly', icon: '📱', desc: 'Access anywhere, anytime on any device.' },
];

export default function Features() {
  return (
    <section className="features">
      <div className="container text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 fade-in-up">Why Choose Us?</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Simple, accurate placement prediction for students.</p>
      </div>
      <div className="grid">
        {features.map((feature, i) => (
          <Card key={i} title={feature.title}>
            <div className="text-4xl mb-4">{feature.icon}</div>
            <p className="text-lg text-gray-600">{feature.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}


