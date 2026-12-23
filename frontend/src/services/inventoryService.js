import apiClient from './api.js';

export const inventoryService = {
  // Get inventory list
  getInventory: async (params = {}) => {
    return await apiClient.get('/inventory', { params });
  },

  // Get stock alerts
  getStockAlerts: async () => {
    return await apiClient.get('/inventory/alerts');
  },

  // Get stock history
  getStockHistory: async (productId, days = 30) => {
    return await apiClient.get('/inventory/history', {
      params: { productId, days },
    });
  },

  // Update stock quantity
  updateStockQuantity: async (productId, quantity, operation = 'set') => {
    return await apiClient.put(`/inventory/${productId}/stock`, {
      quantity,
      operation,
    });
  },

  // Bulk update stock
  bulkUpdateStock: async (items) => {
    return await apiClient.post('/inventory/bulk-update', { items });
  },
};
