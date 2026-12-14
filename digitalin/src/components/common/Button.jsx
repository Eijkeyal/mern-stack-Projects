import React from 'react';
import './Button.css';

export default function Button({ text, onClick, variant = "primary" }) {
  return (
    <button className={`custom-btn ${variant}`} onClick={onClick}>
      {text}
    </button>
  );
}