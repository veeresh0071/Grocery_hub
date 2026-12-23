import apiClient from './api.js';

export const categoryService = {
  getAllCategories: async () => {
    return await apiClient.get('/categories');
  },

  getCategoryBySlug: async (slug) => {
    return await apiClient.get(`/categories/${slug}`);
  },

  createCategory: async (data) => {
    return await apiClient.post('/categories', data);
  },

  updateCategory: async (id, data) => {
    return await apiClient.put(`/categories/${id}`, data);
  },

  deleteCategory: async (id) => {
    return await apiClient.delete(`/categories/${id}`);
  },
};
