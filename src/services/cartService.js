import api from './api';

export const cartService = {
  // Get user's cart
  getCart: async () => {
    try {
      const response = await api.get('/cart');
      console.log('Get cart response:', response);
      return response.cart || response;
    } catch (error) {
      console.error('Get cart error:', error);
      throw error;
    }
  },

  // Add item to cart
  addToCart: async (gameId, quantity = 1) => {
    try {
      const response = await api.post('/cart/add', { gameId, quantity });
      console.log('Add to cart response:', response);
      return response.cart || response;
    } catch (error) {
      console.error('Add to cart error:', error);
      throw error;
    }
  },

  // Update item quantity in cart
  updateCartItem: async (gameId, quantity) => {
    try {
      const response = await api.put('/cart/update', { gameId, quantity });
      return response.cart;
    } catch (error) {
      throw error;
    }
  },

  // Remove item from cart
  removeFromCart: async (gameId) => {
    try {
      const response = await api.post('/cart/remove', { gameId });
      console.log('Remove from cart response:', response);
      return response.cart;
    } catch (error) {
      console.error('Remove from cart error:', error);
      throw error;
    }
  },

  // Clear entire cart
  clearCart: async () => {
    try {
      const response = await api.post('/cart/clear');
      console.log('Clear cart response:', response);
      return response.cart;
    } catch (error) {
      console.error('Clear cart error:', error);
      throw error;
    }
  },

  // Get cart item count
  getCartCount: async () => {
    try {
      const response = await api.get('/cart/count');
      return response.count;
    } catch (error) {
      throw error;
    }
  },

  // Calculate cart total
  getCartTotal: async () => {
    try {
      const response = await api.get('/cart/total');
      return response.total;
    } catch (error) {
      throw error;
    }
  },
};

export default cartService;

