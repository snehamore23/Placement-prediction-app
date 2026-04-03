import { useState } from 'react';
import { useForm } from '../hooks/useForm';
import { predictPlacement } from '../utils/api';
import Card from '../components/UI/Card';

const PredictPage = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const { formData, errors, handleChange, handleSubmit } = useForm({
    ssc_p: '',
    hsc_p: '',
    degree_p: '',
    workex: '',
    etest_p: '',
    specialisation: '',
    mba_p: ''
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const prediction = await predictPlacement(formData);
      setResult(prediction);
    } catch (error) {
      console.error('Prediction error:', error);
      setResult({ error: 'Prediction failed. Please try again.' });
    }
    setLoading(false);
  };

  return (
    <div className="predict-container">
      <Card className="predict-card">
        <h1 className="predict-title">Student Placement Predictor</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="predict-form">
          <div className="form-grid">
            <div className="form-group">
              <label>SSC Percentage</label>
              <input
                type="number"
                name="ssc_p"
                value={formData.ssc_p}
                onChange={handleChange}
                className={errors.ssc_p ? 'error' : ''}
              />
              {errors.ssc_p && <span className="error-text">{errors.ssc_p}</span>}
            </div>
            <div className="form-group">
              <label>HSC Percentage</label>
              <input
                type="number"
                name="hsc_p"
                value={formData.hsc_p}
                onChange={handleChange}
                className={errors.hsc_p ? 'error' : ''}
              />
              {errors.hsc_p && <span className="error-text">{errors.hsc_p}</span>}
            </div>
            {/* Add other fields: degree_p, workex (0/1), etest_p, specialisation (Mkt&HR or Mkt&Fin), mba_p */}
            <div className="form-group">
              <label>Degree Percentage</label>
              <input type="number" name="degree_p" value={formData.degree_p} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Work Experience (0/1)</label>
              <input type="number" min="0" max="1" name="workex" value={formData.workex} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>ETest Percentage</label>
              <input type="number" name="etest_p" value={formData.etest_p} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Specialisation</label>
              <select name="specialisation" value={formData.specialisation} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Mkt&HR">Mkt & HR</option>
                <option value="Mkt&Fin">Mkt & Fin</option>
              </select>
            </div>
            <div className="form-group">
              <label>MBA Percentage</label>
              <input type="number" name="mba_p" value={formData.mba_p} onChange={handleChange} />
            </div>
          </div>
          <button type="submit" disabled={loading} className="predict-button">
            {loading ? 'Predicting...' : 'Predict Placement'}
          </button>
        </form>
        {result && (
          <Card className="result-card">
            <h2>Prediction Result</h2>
            {result.error ? (
              <p className="error">{result.error}</p>
            ) : (
              <div className="result-content">
                <h3>{result.placed === 'Yes' ? '🎉 Placed!' : '📊 Not Placed'}</h3>
                <p>Confidence: <strong>{Math.round(result.confidence * 100)}%</strong></p>
              </div>
            )}
          </Card>
        )}
      </Card>
    </div>
  );
};

export default PredictPage;

