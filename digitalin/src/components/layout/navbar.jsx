import React from 'react'; 
import { Sun, AudioLines } from 'lucide-react'; 
import './navbar.css';
import Menu from '../common/Menu';

export default function Navbar({ toggleTheme }) {
  return (
    <header className="navbar-container">
      <div className="navbar-logo">
        <span>digital</span>
        <span style={{ backgroundColor: "#f26522", color: "#ffffff", padding: "2px 6px", borderRadius: "4px", fontWeight: "bold", display: "inline-block", lineHeight: "1", marginLeft: "4px" }}>
          in
        </span>
      </div>

      <div className="navbar-center-icons">
        <button className="icon-circle" aria-label="Toggle theme" onClick={toggleTheme}>
          <Sun size={20} strokeWidth={2.5} />
        </button>
        <button className="icon-circle" aria-label="Audio">
          <AudioLines size={20} strokeWidth={2.5} />
        </button>
      </div>

      <div className="navbar-menu"> 
        <Menu />
      </div>
    </header>
  );
}