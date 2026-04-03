import { useState } from 'react';
import { predictPlacement } from '../../utils/api';
import Button from '../UI/Button';
import Card from '../UI/Card';
import { useForm } from '../../hooks/useForm';
import '../../css/prediction.css';
import '../../css/global.css';

export default function Prediction() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ cgpa: '', internships: 0, skills: 0 });

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const prediction = await predictPlacement(formData);
      setResult(prediction.placed ? 'Congratulations! High chance of placement.' : 'Work on skills for better chances.');
    } catch (error) {
      setResult('Prediction error. Try again.');
    }
    setLoading(false);
  };

  return (
    <section className="prediction">
      <div className="container text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 fade-in-up">Get Your Prediction</h2>
        <p className="text-xl text-gray-600">Enter your details for instant analysis.</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Card title="Quick Predict">
          <form onSubmit={handlePredict} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <input
                type="number"
                placeholder="CGPA (0-10)"
                value={formData.cgpa}
                onChange={(e) => setFormData({...formData, cgpa: e.target.value})}
                className="p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none w-full text-lg"
                step="0.01"
                min="0"
                max="10"
                required
              />
              <input
                type="number"
                placeholder="Internships"
                value={formData.internships}
                onChange={(e) => setFormData({...formData, internships: parseInt(e.target.value) || 0})}
                className="p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none w-full text-lg"
                min="0"
                required
              />
              <input
                type="number"
                placeholder="Skills Score (0-100)"
                value={formData.skills}
                onChange={(e) => setFormData({...formData, skills: parseInt(e.target.value) || 0})}
                className="p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none w-full text-lg"
                min="0"
                max="100"
                required
              />
            </div>
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? 'Predicting...' : 'Predict Placement'}
            </Button>
          </form>
          {result && (
            <div className="mt-8 p-6 bg-green-100 rounded-2xl text-center result-display">
              <h3 className="text-2xl font-bold text-green-800 mb-2">Result</h3>
              <p className="text-lg">{result}</p>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}


