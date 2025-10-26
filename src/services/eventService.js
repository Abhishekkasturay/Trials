import api from "./api";

export const eventService = {
  createEvent: async (eventData) => {
    const response = await api.post("/events", eventData);
    return response.data;
  },

  getEvents: async (filters = {}) => {
    const response = await api.get("/events", { params: filters });
    return response.data;
  },

  getEventById: async (eventId) => {
    const response = await api.get(`/events/${eventId}`);
    return response.data;
  },

  updateEvent: async (eventId, eventData) => {
    const response = await api.put(`/events/${eventId}`, eventData);
    return response.data;
  },

  deleteEvent: async (eventId) => {
    const response = await api.delete(`/events/${eventId}`);
    return response.data;
  },

  uploadEventImage: async (eventId, formData) => {
    const response = await api.post(`/events/${eventId}/image`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  joinEvent: async (eventId) => {
    const response = await api.post(`/events/${eventId}/join`);
    return response.data;
  },

  leaveEvent: async (eventId) => {
    const response = await api.post(`/events/${eventId}/leave`);
    return response.data;
  },

  setReminder: async (eventId, reminderData) => {
    const response = await api.post(
      `/events/${eventId}/reminder`,
      reminderData
    );
    return response.data;
  },
};
