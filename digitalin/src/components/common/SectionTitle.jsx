import React from 'react';
import './SectionTitle.css';
export default function SectionTitle({text,paragraph}){
  return(
    <div>
      <h2 className = "section-title">
      {text}
    </h2>
    
    <p className="section-description">
          {paragraph}
        </p>
    </div>
    
  )
}