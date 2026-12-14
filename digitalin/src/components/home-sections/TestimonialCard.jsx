import React from 'react';
import './Testimonial.css';
export default function TestimonialCard({quote,name,role,image}){
  return (
    <div className="testimonial-card">
      <div className="quote-mark">"</div>
      <p className="testimonial-text">{quote}</p>
      <div className="testimonial-author">
        <img src={image} alt={name} className="author-img" />
        <h4 className="author-name">{name}</h4>
        <p className="author-role">{role}</p>
      </div>
    </div>
  );
}