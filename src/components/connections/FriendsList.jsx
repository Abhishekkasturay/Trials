import React, { useEffect, useState } from "react";
import { friendService } from "../../services/friendService";
import Header from "../common/Header";
import FriendCard from "./FriendCard";
import { FiSearch } from "react-icons/fi";
import "../../styles/FriendsList.css";

const FriendsList = () => {
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFriends();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = friends.filter((friend) =>
        friend.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredFriends(filtered);
    } else {
      setFilteredFriends(friends);
    }
  }, [searchQuery, friends]);

  const fetchFriends = async () => {
    try {
      const data = await friendService.getFriends();
      setFriends(data);
      setFilteredFriends(data);
    } catch (error) {
      console.error("Error fetching friends:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="friends-list-container">
      <Header title="Connections" showBack={true} showNotification={true} />

      <div className="search-container">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search friends..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="friends-count">
        <h3>{filteredFriends.length} Friends</h3>
      </div>

      <div className="friends-list">
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : filteredFriends.length === 0 ? (
          <div className="empty-state">
            <p>No friends found</p>
          </div>
        ) : (
          filteredFriends.map((friend) => (
            <FriendCard key={friend._id} friend={friend} type="friend" />
          ))
        )}
      </div>
    </div>
  );
};

export default FriendsList;
