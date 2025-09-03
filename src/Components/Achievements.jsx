import React from "react";
import "../App.css";

const Achievements = () => {
  const achievements = [
  ];

  const photos = [
    { id: 1, title: "CHESSBOARD", image: "/images/chess.jpg" },
    { id: 2, title: "EARTH", image: "/images/earth1.jpg" },
    { id: 3, title: "BLACKPEARL SHIP", image: "/images/ship1.jpg" },
    { id: 4, title: "HOME BAR", image: "/images/wine.jpg" },
    { id: 5, title: "ARC REACTOR", image: "/images/ut.png" },
    { id: 6, title: "VICTUS LAPTOP", image: "/images/victus4.png" },
  ];

  return (
    <div className="achievements container py-5">
      <h2 className="text-center mb-4">My Achievements</h2>
      <ul className="achievement-list">
        {achievements.map((item, idx) => (
          <li key={idx} className="achievement-item">
            {item}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 mb-3">Photos</h3>
      <ul className="photos-grid">
        {photos.map((photo) => (
          <li key={photo.id} className="photo-item">
            <img src={photo.image} className="photo-image" alt={photo.title} />
            <p className="photo-title">{photo.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Achievements;
