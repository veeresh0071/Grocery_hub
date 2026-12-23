import apiClient from './api.js';

export const adminService = {
  // Dashboard
  getDashboardStats: async () => {
    return await apiClient.get('/admin/dashboard/stats');
  },

  getSalesChart: async () => {
    return await apiClient.get('/admin/dashboard/sales-chart');
  },

  getTopProducts: async () => {
    return await apiClient.get('/admin/dashboard/top-products');
  },

  getOrdersByStatus: async () => {
    return await apiClient.get('/admin/dashboard/orders-by-status');
  },

  getRecentOrders: async () => {
    return await apiClient.get('/admin/dashboard/recent-orders');
  },

  // Products
  getAdminProducts: async (params = {}) => {
    return await apiClient.get('/admin/products', { params });
  },

  updateAdminProduct: async (id, data) => {
    return await apiClient.put(`/admin/products/${id}`, data);
  },

  deleteAdminProduct: async (id) => {
    return await apiClient.delete(`/admin/products/${id}`);
  },

  updateStockBulk: async (items) => {
    return await apiClient.post('/admin/products/stock/bulk-update', { items });
  },

  getLowStockProducts: async () => {
    return await apiClient.get('/admin/products/low-stock');
  },

  // Orders
  getAdminOrders: async (params = {}) => {
    return await apiClient.get('/admin/orders', { params });
  },

  getAdminOrderDetail: async (orderId) => {
    return await apiClient.get(`/admin/orders/${orderId}`);
  },

  updateOrderStatus: async (orderId, status) => {
    return await apiClient.put(`/admin/orders/${orderId}/status`, {
      status,
      description: `Status changed to ${status}`,
    });
  },

  // Customers
  getAdminCustomers: async (params = {}) => {
    return await apiClient.get('/admin/customers', { params });
  },

  getCustomerOrders: async (customerId) => {
    return await apiClient.get(`/admin/customers/${customerId}/orders`);
  },

  // Coupons
  getAllCoupons: async (params = {}) => {
    return await apiClient.get('/admin/coupons', { params });
  },

  createCoupon: async (data) => {
    return await apiClient.post('/admin/coupons', data);
  },

  updateCoupon: async (couponId, data) => {
    return await apiClient.put(`/admin/coupons/${couponId}`, data);
  },

  deleteCoupon: async (couponId) => {
    return await apiClient.delete(`/admin/coupons/${couponId}`);
  },

  // Settings
  getSettings: async () => {
    return await apiClient.get('/admin/settings');
  },

  updateSettings: async (data) => {
    return await apiClient.put('/admin/settings', data);
  },

  getDeliverySettings: async () => {
    return await apiClient.get('/admin/delivery-settings');
  },

  updateDeliverySettings: async (data) => {
    return await apiClient.put('/admin/delivery-settings', data);
  },
};
