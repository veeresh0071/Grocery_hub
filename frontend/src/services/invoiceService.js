import { fileClient } from './api.js';

export const invoiceService = {
  downloadInvoice: async (orderId) => {
    return await fileClient.get(`/invoices/${orderId}`, {
      responseType: 'blob',
    });
  },

  downloadAdminInvoice: async (orderId) => {
    return await fileClient.get(`/invoices/admin/${orderId}`, {
      responseType: 'blob',
    });
  },
};
