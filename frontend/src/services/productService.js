import apiClient from './api.js';

export const productService = {
  getAllProducts: async (params = {}) => {
    return await apiClient.get('/products', { params });
  },

  getProductById: async (id) => {
    return await apiClient.get(`/products/${id}`);
  },

  searchProducts: async (query, filters = {}) => {
    return await apiClient.get('/products', {
      params: {
        search: query,
        ...filters,
      },
    });
  },

  getProductsByCategory: async (categorySlug, params = {}) => {
    return await apiClient.get('/products', {
      params: {
        category: categorySlug,
        ...params,
      },
    });
  },

  createProduct: async (data) => {
    return await apiClient.post('/products', data);
  },

  updateProduct: async (id, data) => {
    return await apiClient.put(`/products/${id}`, data);
  },

  deleteProduct: async (id) => {
    return await apiClient.delete(`/products/${id}`);
  },
};
