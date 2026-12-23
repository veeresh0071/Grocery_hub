import apiClient from './api.js';

export const paymentService = {
  createOrder: async (data) => {
    return await apiClient.post('/payments/create-order', data);
  },

  verifyPayment: async (data) => {
    return await apiClient.post('/payments/verify', data);
  },

  confirmCOD: async (orderId) => {
    return await apiClient.post(`/payments/confirm-cod/${orderId}`);
  },

  loadRazorpayScript: () => {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error('Failed to load Razorpay script'));
      document.body.appendChild(script);
    });
  },
};
