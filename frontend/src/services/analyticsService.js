import apiClient from './api.js';

export const analyticsService = {
  // Get dashboard analytics
  getDashboardAnalytics: async () => {
    return await apiClient.get('/analytics/dashboard');
  },

  // Get sales metrics
  getSalesMetrics: async (period = '30d') => {
    return await apiClient.get('/analytics/sales', {
      params: { period },
    });
  },

  // Get category performance
  getCategoryPerformance: async () => {
    return await apiClient.get('/analytics/categories');
  },

  // Get product performance
  getProductPerformance: async (params = {}) => {
    return await apiClient.get('/analytics/products', { params });
  },

  // Get customer metrics
  getCustomerMetrics: async () => {
    return await apiClient.get('/analytics/customers');
  },
};
