import apiClient from './api.js';

export const userService = {
  // Profile
  getUserProfile: async () => {
    return await apiClient.get('/users/profile');
  },

  updateUserProfile: async (data) => {
    return await apiClient.put('/users/profile', data);
  },

  // Addresses
  getSavedAddresses: async () => {
    return await apiClient.get('/users/addresses');
  },

  addAddress: async (data) => {
    return await apiClient.post('/users/addresses', data);
  },

  updateAddress: async (addressId, data) => {
    return await apiClient.put(`/users/addresses/${addressId}`, data);
  },

  deleteAddress: async (addressId) => {
    return await apiClient.delete(`/users/addresses/${addressId}`);
  },

  setDefaultAddress: async (addressId) => {
    return await apiClient.put(`/users/addresses/${addressId}/default`);
  },
};
