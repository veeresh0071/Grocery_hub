import apiClient from './api.js';

export const refundService = {
  processRefund: async (orderId, data) => {
    return await apiClient.post(`/refunds/${orderId}/process`, data);
  },

  getAllRefunds: async () => {
    return await apiClient.get('/refunds');
  },
};
