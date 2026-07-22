import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import ordersService from '../services/ordersService';

const OrderContext = createContext();

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    // If user is signed in, load orders from backend. Guests do not have persistent orders.
    const loadOrders = async () => {
      if (user && user.token) {
        try {
          const resp = await ordersService.getUserOrders();
          // resp.orders expected shape from backend
          setOrders(resp.orders || []);
        } catch (error) {
          console.error('Failed to load orders from backend:', error);
          // If backend fails, return empty list (orders are canonical in DB)
          setOrders([]);
        }
      } else {
        // Guests have no persisted orders in DB; keep in-memory empty state
        setOrders([]);
      }
    };

    loadOrders();
  }, [user]);

  const createOrder = async (orderData) => {
    // Require authentication for order creation
    if (!(user && user.token)) {
      throw new Error('Authentication required to create orders');
    }

    try {
      const created = await ordersService.createOrder(orderData);
      // Refresh orders list from backend
      const resp = await ordersService.getUserOrders();
      setOrders(resp.orders || []);
      return created;
    } catch (error) {
      console.error('Failed to create order in backend:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    // Admin or backend-driven updates should persist to the backend if possible
    if (user && user.token) {
      try {
        await ordersService.updateOrderStatus(orderId, status);
        const resp = await ordersService.getUserOrders();
        setOrders(resp.orders || []);
        return;
      } catch (error) {
        console.error('Failed to update order status in backend:', error);
        // fallback to local update
      }
    }

    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status, updatedAt: new Date().toISOString() }
        : order
    );
    setOrders(updatedOrders);
  };

  const getUserOrders = (userId) => {
    return orders.filter(order => order.userId === userId);
  };

  const getAllOrders = () => {
    return orders;
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const value = {
    orders,
    createOrder,
    updateOrderStatus,
    getUserOrders,
    getAllOrders,
    getOrderById
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

