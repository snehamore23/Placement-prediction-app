// LandingPage.jsx
import Hero from '../components/Hero/Hero';
import Features from '../components/Features/Features';
import Prediction from '../components/Prediction/Prediction';
import MainLayout from '../layouts/MainLayout';

export default function LandingPage() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <Prediction />
    </MainLayout>
  );
}

