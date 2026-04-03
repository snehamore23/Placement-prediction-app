import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PredictPage from './pages/PredictPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/predict" element={<PredictPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}

export default App;
