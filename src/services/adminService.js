import api from './api';

export const adminService = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get('/admin/dashboard');
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get all users
  getUsers: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          queryParams.append(key, params[key]);
        }
      });

      const endpoint = `/admin/users${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await api.get(endpoint);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get single user
  getUser: async (userId) => {
    try {
      const response = await api.get(`/admin/users/${userId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Update user status
  updateUserStatus: async (userId, isActive) => {
    try {
      const response = await api.patch(`/admin/users/${userId}/status`, { isActive });
      return response.user;
    } catch (error) {
      throw error;
    }
  },

  // Update user role
  updateUserRole: async (userId, role) => {
    try {
      const response = await api.patch(`/admin/users/${userId}/role`, { role });
      return response.user;
    } catch (error) {
      throw error;
    }
  },

  // Delete user
  deleteUser: async (userId) => {
    try {
      const response = await api.delete(`/admin/users/${userId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Bulk operations for games
  bulkGameOperation: async (action, gameIds) => {
    try {
      const response = await api.post('/admin/games/bulk', { action, gameIds });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get system statistics
  getSystemStats: async (period = '30d') => {
    try {
      const response = await api.get(`/admin/stats?period=${period}`);
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default adminService;


