import api, { auth } from './api';

export const authService = {
  // Register new user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      
      // Store token and user data
      auth.setToken(response.token);
      auth.setUser(response.user);
      
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      
      // Store token and user data
      const userWithToken = { ...response.user, token: response.token };
      auth.setUser(userWithToken);
      
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Logout user
  logout: () => {
    auth.removeToken();
    auth.removeUser();
  },

  // Get current user profile
  getProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.user;
    } catch (error) {
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (profileData) => {
    try {
      const response = await api.put('/auth/profile', profileData);
      
      // Update stored user data
      auth.setUser(response.user);
      
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Change password
  changePassword: async (passwordData) => {
    try {
      const response = await api.put('/auth/change-password', passwordData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Verify token
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify');
      return response;
    } catch (error) {
      // If token is invalid, remove it
      auth.removeToken();
      auth.removeUser();
      throw error;
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return auth.isAuthenticated();
  },

  // Check if user is admin
  isAdmin: () => {
    return auth.isAdmin();
  },

  // Get current user
  getCurrentUser: () => {
    return auth.getUser();
  },
};

export default authService;


