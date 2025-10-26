import React, { useEffect, useState } from "react";
import { friendService } from "../../services/friendService";
import Header from "../common/Header";
import FriendCard from "./FriendCard";
import "../../styles/FriendsList.css";

const SuggestedFriends = () => {
  const [suggestedFriends, setSuggestedFriends] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSuggestedFriends();
  }, []);

  const fetchSuggestedFriends = async () => {
    try {
      const data = await friendService.getSuggestedFriends();
      setSuggestedFriends(data);
    } catch (error) {
      console.error("Error fetching suggested friends:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (action, friendId) => {
    if (action === "add") {
      try {
        await friendService.sendFriendRequest(friendId);
        setSuggestedFriends((prev) => prev.filter((f) => f._id !== friendId));
      } catch (error) {
        console.error("Error sending friend request:", error);
      }
    }
  };

  return (
    <div className="friends-list-container">
      <Header title="Suggested Friends" showBack={true} />

      <div className="friends-list">
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : suggestedFriends.length === 0 ? (
          <div className="empty-state">
            <p>No suggestions available</p>
          </div>
        ) : (
          suggestedFriends.map((friend) => (
            <FriendCard
              key={friend._id}
              friend={friend}
              type="suggested"
              onAction={handleAction}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default SuggestedFriends;
