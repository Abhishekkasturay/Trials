import api from "./api";

export const userService = {
  getProfile: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  updateProfile: async (userId, data) => {
    const response = await api.put(`/users/${userId}`, data);
    return response.data;
  },

  updateProfilePicture: async (userId, formData) => {
    const response = await api.post(
      `/users/${userId}/profile-picture`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  },

  updatePreferences: async (userId, preferences) => {
    const response = await api.put(`/users/${userId}/preferences`, preferences);
    return response.data;
  },

  getNotificationSettings: async (userId) => {
    const response = await api.get(`/users/${userId}/notification-settings`);
    return response.data;
  },

  updateNotificationSettings: async (userId, settings) => {
    const response = await api.put(
      `/users/${userId}/notification-settings`,
      settings
    );
    return response.data;
  },
};
