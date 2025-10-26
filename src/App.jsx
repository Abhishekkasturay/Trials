import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";

// Auth Components
import SignUp from "./components/auth/SignUp";
import Login from "./components/auth/Login";

// Connection Components
import FriendsList from "./components/connections/FriendsList";
import SuggestedFriends from "./components/connections/SuggestedFriends";
import FriendRequests from "./components/connections/FriendRequests";

// Profile Components
import ProfileDetails from "./components/profile/ProfileDetails";

// Event Components
import CreateEvent from "./components/events/CreateEvent";

import "./styles/global.css";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const { fetchCurrentUser, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token && !isAuthenticated) {
      fetchCurrentUser();
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/:userId"
          element={
            <ProtectedRoute>
              <ProfileDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/friends"
          element={
            <ProtectedRoute>
              <FriendsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/friends/suggested"
          element={
            <ProtectedRoute>
              <SuggestedFriends />
            </ProtectedRoute>
          }
        />
        <Route
          path="/friends/requests"
          element={
            <ProtectedRoute>
              <FriendRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/create"
          element={
            <ProtectedRoute>
              <CreateEvent />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
