import apiClient from './api.js';

export const authService = {
  register: async (data) => {
    const response = await apiClient.post('/auth/register', data);
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    return response;
  },

  login: async (data) => {
    const response = await apiClient.post('/auth/login', data);
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    return response;
  },

  logout: () => {
    localStorage.removeItem('authToken');
  },

  getProfile: async () => {
    return await apiClient.get('/auth/profile');
  },

  updateProfile: async (data) => {
    return await apiClient.put('/auth/profile', data);
  },

  getToken: () => {
    return localStorage.getItem('authToken');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
};
