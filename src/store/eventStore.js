import { create } from "zustand";
import { eventService } from "../services/eventService";

export const useEventStore = create((set) => ({
  events: [],
  currentEvent: null,
  isLoading: false,
  error: null,

  fetchEvents: async (filters) => {
    set({ isLoading: true, error: null });
    try {
      const data = await eventService.getEvents(filters);
      set({ events: data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
    }
  },

  createEvent: async (eventData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await eventService.createEvent(eventData);
      set((state) => ({
        events: [...state.events, data],
        isLoading: false,
      }));
      return data;
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
      throw error;
    }
  },

  fetchEventById: async (eventId) => {
    set({ isLoading: true, error: null });
    try {
      const data = await eventService.getEventById(eventId);
      set({ currentEvent: data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
    }
  },
}));
