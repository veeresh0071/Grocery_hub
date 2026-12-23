import apiClient from './api.js';

export const reviewService = {
  // Get reviews for a product
  getProductReviews: async (productId, limit = 10, offset = 0, sortBy = 'recent') => {
    return await apiClient.get(`/reviews/product/${productId}`, {
      params: { limit, offset, sortBy },
    });
  },

  // Add review
  addReview: async (productId, reviewData) => {
    return await apiClient.post('/reviews', {
      productId,
      ...reviewData,
    });
  },

  // Update review
  updateReview: async (reviewId, reviewData) => {
    return await apiClient.put(`/reviews/${reviewId}`, reviewData);
  },

  // Delete review
  deleteReview: async (reviewId) => {
    return await apiClient.delete(`/reviews/${reviewId}`);
  },

  // Mark review as helpful
  markHelpful: async (reviewId) => {
    return await apiClient.post(`/reviews/${reviewId}/helpful`);
  },
};
