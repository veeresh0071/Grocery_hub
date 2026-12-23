import apiClient from './api.js';

export const searchService = {
  // Global search for products and categories
  globalSearch: async (query, type = 'all', limit = 10) => {
    return await apiClient.get('/search', {
      params: { q: query, type, limit },
    });
  },

  // Advanced search with filters
  advancedSearch: async (params = {}) => {
    return await apiClient.get('/search/advanced', { params });
  },

  // Get trending searches
  getTrendingSearches: async () => {
    return await apiClient.get('/search/trending');
  },

  // Get search suggestions (autocomplete)
  getSearchSuggestions: async (query) => {
    return await apiClient.get('/search/suggestions', {
      params: { q: query },
    });
  },
};
