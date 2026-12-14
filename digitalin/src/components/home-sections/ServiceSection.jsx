import React from 'react';
import ServiceCard from './ServiceCard';
import { serviceData } from '../../data/ServiceData.jsx';
import './ServiceSection.css';

export default function ServiceSection() {
  const handleWheel = (e) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="service-container" onWheel={handleWheel}>
      {serviceData.map((service) => (
        <ServiceCard 
          key={service.id} 
          title={service.title} 
          image={service.image} 
        />
      ))}
    </div>
  );
}
