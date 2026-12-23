import apiClient from './api.js';

export const orderService = {
  createOrder: async (data) => {
    return await apiClient.post('/orders', data);
  },

  getUserOrders: async (params = {}) => {
    return await apiClient.get('/orders', { params });
  },

  getOrderById: async (orderId) => {
    return await apiClient.get(`/orders/${orderId}`);
  },

  updateOrderStatus: async (orderId, data) => {
    return await apiClient.put(`/orders/${orderId}/status`, data);
  },

  cancelOrder: async (orderId) => {
    return await apiClient.put(`/orders/${orderId}/cancel`);
  },
};
