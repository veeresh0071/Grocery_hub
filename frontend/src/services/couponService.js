import apiClient from './api.js';

export const couponService = {
  // Get public coupons
  getPublicCoupons: async (params = {}) => {
    return await apiClient.get('/coupons/public', { params });
  },

  // Validate coupon before applying
  validateCoupon: async (code, orderValue) => {
    return await apiClient.post('/coupons/validate', {
      code,
      orderValue,
    });
  },

  // Apply coupon to order
  applyCoupon: async (code, orderId) => {
    return await apiClient.post('/coupons/apply', {
      code,
      orderId,
    });
  },

  // Admin: Create coupon
  createCoupon: async (data) => {
    return await apiClient.post('/coupons', data);
  },

  // Admin: Get coupon stats
  getCouponStats: async () => {
    return await apiClient.get('/coupons/stats');
  },

  // Admin: Update coupon
  updateCoupon: async (couponId, data) => {
    return await apiClient.put(`/coupons/${couponId}`, data);
  },

  // Admin: Delete coupon
  deleteCoupon: async (couponId) => {
    return await apiClient.delete(`/coupons/${couponId}`);
  },
};
