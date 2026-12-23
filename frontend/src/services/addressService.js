import apiClient from './api.js';

export const addressService = {
  getAddresses: async () => {
    return await apiClient.get('/addresses');
  },

  addAddress: async (data) => {
    return await apiClient.post('/addresses', data);
  },

  updateAddress: async (addressId, data) => {
    return await apiClient.put(`/addresses/${addressId}`, data);
  },

  deleteAddress: async (addressId) => {
    return await apiClient.delete(`/addresses/${addressId}`);
  },
};
