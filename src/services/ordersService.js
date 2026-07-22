import api from './api';

export const ordersService = {
  // Create new order
  createOrder: async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      return response.order;
    } catch (error) {
      throw error;
    }
  },

  // Get user's orders
  getUserOrders: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          queryParams.append(key, params[key]);
        }
      });

      const endpoint = `/orders${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await api.get(endpoint);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get single order
  getOrder: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.order;
    } catch (error) {
      throw error;
    }
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    try {
      const response = await api.patch(`/orders/${orderId}/cancel`);
      return response.order;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update order status
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.patch(`/orders/${orderId}/status`, { status });
      return response.order;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update payment status
  updatePaymentStatus: async (orderId, paymentStatus) => {
    try {
      const response = await api.patch(`/orders/${orderId}/payment-status`, { paymentStatus });
      return response.order;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Get all orders
  getAllOrders: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          queryParams.append(key, params[key]);
        }
      });

      const endpoint = `/orders/admin/all${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await api.get(endpoint);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Get order statistics
  getOrderStats: async () => {
    try {
      const response = await api.get('/orders/admin/stats');
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default ordersService;


