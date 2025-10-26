import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import { useAuthStore } from "../../store/authStore";
import { friendService } from "../../services/friendService";
import Header from "../common/Header";
import Avatar from "../common/Avatar";
import Button from "../common/Button";
import {
  FiEdit2,
  FiMapPin,
  FiBriefcase,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import "../../styles/ProfileDetails.css";

const ProfileDetails = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { profile, fetchProfile, isLoading } = useUserStore();
  const [friendshipStatus, setFriendshipStatus] = useState(null);

  const isOwnProfile = !userId || userId === user?._id;

  useEffect(() => {
    fetchProfile(userId || user?._id);
  }, [userId, user]);

  const handleSendRequest = async () => {
    try {
      await friendService.sendFriendRequest(profile._id);
      setFriendshipStatus("pending");
    } catch (error) {
      console.error("Error sending request:", error);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="error">Profile not found</div>;
  }

  return (
    <div className="profile-container">
      <Header
        title={isOwnProfile ? "My Profile" : "Profile"}
        showBack={true}
        showMenu={true}
      />

      <div className="profile-header">
        <Avatar src={profile.profilePicture} alt={profile.name} size="xlarge" />
        <h2 className="profile-name">{profile.name}</h2>
        {profile.profession && (
          <p className="profile-profession">{profile.profession}</p>
        )}
      </div>

      <div className="profile-actions">
        {isOwnProfile ? (
          <Button
            variant="primary"
            icon={<FiEdit2 />}
            onClick={() => navigate("/profile/edit")}
            fullWidth
          >
            Edit Profile
          </Button>
        ) : (
          <>
            {friendshipStatus === "friends" ? (
              <Button variant="outline" fullWidth>
                Friends
              </Button>
            ) : friendshipStatus === "pending" ? (
              <Button variant="outline" fullWidth disabled>
                Request Sent
              </Button>
            ) : (
              <Button variant="primary" fullWidth onClick={handleSendRequest}>
                Add Friend
              </Button>
            )}
          </>
        )}
      </div>

      <div className="profile-info">
        <h3>About</h3>
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}

        <div className="profile-details">
          {profile.email && (
            <div className="detail-item">
              <FiMail className="detail-icon" />
              <span>{profile.email}</span>
            </div>
          )}
          {profile.mobile && (
            <div className="detail-item">
              <FiPhone className="detail-icon" />
              <span>{profile.mobile}</span>
            </div>
          )}
          {profile.location && (
            <div className="detail-item">
              <FiMapPin className="detail-icon" />
              <span>{profile.location}</span>
            </div>
          )}
          {profile.profession && (
            <div className="detail-item">
              <FiBriefcase className="detail-icon" />
              <span>{profile.profession}</span>
            </div>
          )}
        </div>
      </div>

      {profile.interests && profile.interests.length > 0 && (
        <div className="profile-section">
          <h3>Interests</h3>
          <div className="interests-tags">
            {profile.interests.map((interest, index) => (
              <span key={index} className="interest-tag">
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDetails;
