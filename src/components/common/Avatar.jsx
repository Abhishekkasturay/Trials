import React from "react";
import "../../styles/Avatar.css";

const Avatar = ({
  src,
  alt = "User",
  size = "medium",
  online = false,
  onClick,
}) => {
  const getInitials = (name) => {
    return (
      name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "U"
    );
  };

  return (
    <div
      className={`avatar avatar-${size} ${onClick ? "avatar-clickable" : ""}`}
      onClick={onClick}
    >
      {src ? (
        <img src={src} alt={alt} className="avatar-image" />
      ) : (
        <div className="avatar-placeholder">{getInitials(alt)}</div>
      )}
      {online && <span className="avatar-status"></span>}
    </div>
  );
};

export default Avatar;
