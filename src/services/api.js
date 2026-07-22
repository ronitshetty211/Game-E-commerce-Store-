const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  try {
    const user = localStorage.getItem('gameStoreUser');
    if (user) {
      const userData = JSON.parse(user);
      return userData.token;
    }
    // Also check for standalone token (backward compatibility)
    const token = localStorage.getItem('authToken');
    if (token) {
      return token;
    }
  } catch (error) {
    console.error('Error getting auth token:', error);
  }
  return null;
};

// Helper function to set auth token in localStorage
const setAuthToken = (token) => {
  const userData = getUserData() || {};
  userData.token = token;
  setUserData(userData);
};

// Helper function to remove auth token from localStorage
const removeAuthToken = () => {
  removeUserData();
};

// Helper function to get user data from localStorage
const getUserData = () => {
  const userData = localStorage.getItem('gameStoreUser');
  return userData ? JSON.parse(userData) : null;
};

// Helper function to set user data in localStorage
const setUserData = (user) => {
  localStorage.setItem('gameStoreUser', JSON.stringify(user));
};

// Helper function to remove user data from localStorage
const removeUserData = () => {
  localStorage.removeItem('gameStoreUser');
};

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  console.log('API Request:', { url, token: token ? 'present' : 'missing', options });

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    console.log('API Response:', { 
      url,
      status: response.status, 
      data,
      headers: Object.fromEntries(response.headers.entries())
    });

    if (!response.ok) {
      // Enhanced error handling with more details
      const error = new Error(data.message || data.error || 'API request failed');
      error.status = response.status;
      error.details = data.details || {};
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// API methods
export const api = {
  // GET request
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),

  // POST request
  post: (endpoint, data) => apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  // PUT request
  put: (endpoint, data) => apiRequest(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  // PATCH request
  patch: (endpoint, data) => apiRequest(endpoint, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  // DELETE request
  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' }),
};

// Auth helpers
export const auth = {
  getToken: getAuthToken,
  setToken: setAuthToken,
  removeToken: removeAuthToken,
  getUser: getUserData,
  setUser: setUserData,
  removeUser: removeUserData,
  isAuthenticated: () => !!getAuthToken(),
  isAdmin: () => {
    const user = getUserData();
    return user && user.role === 'admin';
  },
};

export default api;

