import axios from 'axios';

// Create axios instance with base URL from environment variable
const instance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'https://backoffice.questdigiflex.com'
});

// Setup axios interceptor to add JWT token to all requests
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Setup axios interceptor to handle 401 errors
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUsername');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default instance;
