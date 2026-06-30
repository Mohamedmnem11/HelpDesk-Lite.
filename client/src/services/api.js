import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const persistedState = localStorage.getItem('persist:auth');

  if (persistedState) {
    try {
      const parsed = JSON.parse(persistedState);

      const token = parsed.token
        ? JSON.parse(parsed.token)
        : null;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.error(err);
    }
  }

  return config;
});

export default api;