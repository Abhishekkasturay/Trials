import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiBell, FiSearch, FiMoreVertical } from "react-icons/fi";
import "../../styles/Header.css";

const Header = ({
  title,
  showBack = false,
  showNotification = false,
  showSearch = false,
  showMenu = false,
  onBackClick,
  rightAction,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        {showBack && (
          <button className="icon-btn" onClick={handleBack}>
            <FiArrowLeft size={24} />
          </button>
        )}
        <h1 className="header-title">{title}</h1>
      </div>
      <div className="header-right">
        {showSearch && (
          <button className="icon-btn">
            <FiSearch size={22} />
          </button>
        )}
        {showNotification && (
          <button
            className="icon-btn"
            onClick={() => navigate("/notifications")}
          >
            <FiBell size={22} />
          </button>
        )}
        {showMenu && (
          <button className="icon-btn">
            <FiMoreVertical size={22} />
          </button>
        )}
        {rightAction}
      </div>
    </header>
  );
};

export default Header;
