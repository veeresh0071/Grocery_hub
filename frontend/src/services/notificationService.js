import apiClient from './api.js';

export const notificationService = {
  // Get notification settings
  getNotificationSettings: async () => {
    return await apiClient.get('/notifications/settings');
  },

  // Update notification settings
  updateNotificationSettings: async (settings) => {
    return await apiClient.put('/notifications/settings', settings);
  },

  // Get notifications
  getNotifications: async (limit = 20, offset = 0, unread = false) => {
    return await apiClient.get('/notifications', {
      params: { limit, offset, unread },
    });
  },

  // Get unread count
  getUnreadCount: async () => {
    return await apiClient.get('/notifications/count/unread');
  },

  // Mark as read
  markAsRead: async (notificationId) => {
    return await apiClient.put(`/notifications/${notificationId}/read`);
  },

  // Mark all as read
  markAllAsRead: async () => {
    return await apiClient.put('/notifications/read-all');
  },

  // Delete notification
  deleteNotification: async (notificationId) => {
    return await apiClient.delete(`/notifications/${notificationId}`);
  },
};
