import React from 'react';
import '../css/Card.css'; // Import the CSS file for styling

const Card = ({ imageUrl, title ,noQuestions}) => {
  return (
    <div className="card">
      {/* <img src={imageUrl} alt={title} className="card-image" /> */}
      <h3 className="card-title">{title}</h3>
      <h4 className="card-title">{noQuestions}</h4>
    </div>
  );
};

export default Card;