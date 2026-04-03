import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export const predictPlacement = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE}/predict`, formData);
    return response.data;
  } catch (error) {
    throw new Error('API call failed');
  }
};

