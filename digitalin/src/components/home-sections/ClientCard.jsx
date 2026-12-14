import React from 'react';
import './ClientCard.css';

export default function ClientCard({ image, alt }) {
  return (
    <div className="client-card">
      <img src={image} alt={alt} className="client-logo" />
    </div>
  );
}