import { create } from "zustand";
import { userService } from "../services/userService";

export const useUserStore = create((set, get) => ({
  profile: null,
  profiles: {},
  isLoading: false,
  error: null,

  fetchProfile: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const data = await userService.getProfile(userId);
      const profiles = get().profiles;
      set({
        profile: data,
        profiles: { ...profiles, [userId]: data },
        isLoading: false,
      });
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
    }
  },

  updateProfile: async (userId, profileData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await userService.updateProfile(userId, profileData);
      set({ profile: data, isLoading: false });
      return data;
    } catch (error) {
      set({ error: error.response?.data?.message, isLoading: false });
      throw error;
    }
  },

  updateProfilePicture: async (userId, file) => {
    const formData = new FormData();
    formData.append("image", file);
    try {
      const data = await userService.updateProfilePicture(userId, formData);
      const currentProfile = get().profile;
      set({
        profile: { ...currentProfile, profilePicture: data.profilePicture },
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
