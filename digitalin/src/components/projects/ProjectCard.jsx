import React from 'react';
import Button from '../common/Button'; 
import './ProjectCard.css';

export default function ProjectCard({ title, description, image, reverse }) {
  return (
    <div className={`project-card ${reverse ? 'reverse-layout' : ''}`}>
      
      <div className="project-image">
        <img src={image} alt={title} />
      </div>
      
      <div className="project-content">
        <h2>{title}</h2>
        <p>{description}</p>
        <div style={{ marginTop: '20px' }}>
          <Button text="View project" variant="secondary" />
        </div>
      </div>

    </div>
  );
}