import React from 'react';
import ClientCard from './ClientCard';
import { clientsData } from '../../data/ClientsData';
import './ClientSection.css';

export default function ClientSection() {
  return (
    <div className="client-grid-container">
      {clientsData.map((client) => (
        <ClientCard 
          key={client.id} 
          image={client.image} 
          alt={client.alt} 
        />
      ))}
    </div>
  );
}