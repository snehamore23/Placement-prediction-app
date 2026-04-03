import { useState, useEffect } from 'react';

export const useForm = (initialData) => {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const validate = (data) => {
    const newErrors = {};

    if (!data.ssc_p || data.ssc_p < 0 || data.ssc_p > 100) newErrors.ssc_p = 'Invalid SSC %';
    if (!data.hsc_p || data.hsc_p < 0 || data.hsc_p > 100) newErrors.hsc_p = 'Invalid HSC %';
    // Add validation for other fields similarly

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      callback(formData);
    }
  };

  return { formData, errors, handleChange, handleSubmit };
};

