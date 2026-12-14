import React from 'react';
import './Stats.css';
import { statsData } from '../../data/Stats'; 

export default function Stats() {
  return (
    <div className="stats-grid-container">
      
      {statsData.map((stat) => (
        <div key={stat.id} className={`stat-card ${stat.gridClass}`}>
          {stat.number && (
            <h2 className="stat-number">
              {stat.number}<span>+</span>
            </h2>
          )}
          
          <p className={`stat-label ${stat.isTitleCard ? 'center-label' : ''}`}>
            {stat.title}
          </p>

        </div>
      ))}

    </div>
  );
}