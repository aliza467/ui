import React from "react";
import "./Card.css";

export default function Card({ image, title, description, button }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
      <div className="card-text">
        <h3>{title}</h3>
        <p>{description}</p>
       <p>{button}</p>
      </div>
    </div>
  );
}
