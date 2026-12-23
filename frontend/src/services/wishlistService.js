import apiClient from './api.js';

export const wishlistService = {
  getWishlist: async () => {
    return await apiClient.get('/wishlist');
  },

  addToWishlist: async (productId) => {
    return await apiClient.post('/wishlist', { product_id: productId });
  },

  removeFromWishlist: async (productId) => {
    return await apiClient.delete(`/wishlist/${productId}`);
  },

  checkWishlist: async (productId) => {
    return await apiClient.get('/wishlist/check', {
      params: { product_id: productId },
    });
  },
};
