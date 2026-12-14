import React from 'react';
import { socialData } from '../../data/socialData';
import './SocialGrid.css';

export default function SocialGrid() {
  return (
    <div className="social-grid-container">
      {socialData.map((social) => (
        <a 
          key={social.id} 
          href={social.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="social-card"
        >
          <img src={social.image} alt={social.name} className="social-img" />
        </a>
      ))}
    </div>
  );
}