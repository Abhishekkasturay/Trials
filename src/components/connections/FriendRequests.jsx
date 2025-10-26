import React, { useEffect, useState } from "react";
import { friendService } from "../../services/friendService";
import Header from "../common/Header";
import FriendCard from "./FriendCard";
import "../../styles/FriendsList.css";

const FriendRequests = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await friendService.getFriendRequests();
      setRequests(data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (action, requestId) => {
    try {
      if (action === "accept") {
        await friendService.acceptFriendRequest(requestId);
      } else if (action === "reject") {
        await friendService.rejectFriendRequest(requestId);
      }
      setRequests((prev) => prev.filter((r) => r._id !== requestId));
    } catch (error) {
      console.error("Error handling request:", error);
    }
  };

  return (
    <div className="friends-list-container">
      <Header title="Friend Requests" showBack={true} />

      <div className="friends-list">
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : requests.length === 0 ? (
          <div className="empty-state">
            <p>No pending requests</p>
          </div>
        ) : (
          requests.map((request) => (
            <FriendCard
              key={request._id}
              friend={request}
              type="request"
              onAction={handleAction}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default FriendRequests;
