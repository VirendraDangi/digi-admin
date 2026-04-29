import axios from 'axios';

// Set base URL for API requests based on environment
const getBaseURL = () => {
  // Use environment variable if set, otherwise use defaults
  if (process.env.REACT_APP_API_URL) {
    console.log('Using REACT_APP_API_URL:', process.env.REACT_APP_API_URL);
    return process.env.REACT_APP_API_URL;
  }
  
  // Fallback: production vs development
  if (process.env.NODE_ENV === 'production') {
    console.log('Production mode, using default backend URL');
    return 'https://backoffice.questdigiflex.com';
  }
  
  console.log('Development mode, using localhost');
  return 'http://localhost:9001';
};

const baseURL = getBaseURL();
axios.defaults.baseURL = baseURL;

console.log('=== AXIOS CONFIG ===');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('REACT_APP_API_URL:', process.env.REACT_APP_API_URL);
console.log('Final baseURL:', baseURL);
console.log('===================');

// Setup axios interceptor to add JWT token to all requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    // Log each request
    console.log('API Request:', config.method?.toUpperCase(), axios.defaults.baseURL + config.url);
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Setup axios interceptor to handle 401 errors
axios.interceptors.response.use(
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

export default axios;
