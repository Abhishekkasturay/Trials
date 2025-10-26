import api from "./api";

export const friendService = {
  getFriends: async () => {
    const response = await api.get("/friends");
    return response.data;
  },

  getSuggestedFriends: async () => {
    const response = await api.get("/friends/suggested");
    return response.data;
  },

  getFriendRequests: async () => {
    const response = await api.get("/friends/requests");
    return response.data;
  },

  sendFriendRequest: async (userId) => {
    const response = await api.post("/friends/request", { userId });
    return response.data;
  },

  acceptFriendRequest: async (requestId) => {
    const response = await api.post(`/friends/request/${requestId}/accept`);
    return response.data;
  },

  rejectFriendRequest: async (requestId) => {
    const response = await api.post(`/friends/request/${requestId}/reject`);
    return response.data;
  },

  removeFriend: async (friendId) => {
    const response = await api.delete(`/friends/${friendId}`);
    return response.data;
  },

  blockUser: async (userId) => {
    const response = await api.post(`/friends/block`, { userId });
    return response.data;
  },
};
