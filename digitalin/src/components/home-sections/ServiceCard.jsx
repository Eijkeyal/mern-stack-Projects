import React from 'react';
import './ServiceCard.css';

export default function ServiceCard({ title, image }) {
  return (
    <div className="service-card" style={{ backgroundImage: `url(${image})` }}>
      <div className="service-overlay"></div>
      <h3 className="service-title">{title}</h3>
    </div>
  );
}