import React from "react";
import "./Profilecard.css"; // external CSS

const ProfileCard = ({ name, age, location, image }) => {
  // Inline styles
  const cardStyle = {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
    width: "260px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "10px auto"
  };

  const imageStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
  };

  return (
    <div style={cardStyle} className="profile-card">
      <img src={image} alt={name} style={imageStyle} />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-location">Location: {location}</p>
    </div>
  );
};

export default ProfileCard;
