import React from "react";
import Avatar from "../common/Avatar";
import Button from "../common/Button";
import { FiUserPlus, FiUserCheck, FiUserX } from "react-icons/fi";
import "../../styles/FriendCard.css";

const FriendCard = ({
  friend,
  type = "friend", // 'friend', 'suggested', 'request'
  onAction,
}) => {
  const renderActions = () => {
    switch (type) {
      case "suggested":
        return (
          <Button
            variant="primary"
            size="small"
            icon={<FiUserPlus />}
            onClick={() => onAction("add", friend._id)}
          >
            Add
          </Button>
        );
      case "request":
        return (
          <div className="friend-card-actions">
            <Button
              variant="primary"
              size="small"
              onClick={() => onAction("accept", friend._id)}
            >
              Accept
            </Button>
            <Button
              variant="outline"
              size="small"
              onClick={() => onAction("reject", friend._id)}
            >
              Reject
            </Button>
          </div>
        );
      case "friend":
        return (
          <Button variant="outline" size="small" icon={<FiUserCheck />}>
            Friends
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="friend-card">
      <Avatar
        src={friend.profilePicture}
        alt={friend.name}
        size="large"
        online={friend.isOnline}
      />
      <div className="friend-card-info">
        <h3 className="friend-name">{friend.name}</h3>
        {friend.profession && (
          <p className="friend-profession">{friend.profession}</p>
        )}
        {friend.mutualFriends > 0 && (
          <p className="friend-mutual">{friend.mutualFriends} mutual friends</p>
        )}
        {friend.location && (
          <p className="friend-location">{friend.location}</p>
        )}
      </div>
      <div className="friend-card-action">{renderActions()}</div>
    </div>
  );
};

export default FriendCard;
