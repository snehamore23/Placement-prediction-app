import heroImg from '../../assets/hero.png';
import Button from '../UI/Button';
import '../../css/hero.css';
import '../../css/global.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container grid md:grid-cols-2 gap-12 items-center fade-in-up">
        <div className="text-center md:text-left space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Predict Your<br />Placement Chances
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-lg mx-auto md:mx-0">
            AI-powered tool to predict campus placement using your academic record. Get instant insights!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg">Try Predictor Now</Button>
            <Button variant="secondary" size="lg">Learn More</Button>
          </div>
        </div>
        <div className="hero-image-container flex justify-center">
          <img src={heroImg} alt="Student placement prediction" className="w-full max-w-2xl h-auto drop-shadow-2xl animate-float" />
        </div>
      </div>
    </section>
  );
}


