import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkBackendHealth = async () => {
  const response = await API.get('/api/health');
  return response.data;
};

export default API;