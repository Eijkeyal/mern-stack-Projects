import React, { useState } from 'react';
import Navbar from './src/components/layout/navbar.jsx'; 
import Home from './src/pages/Home.jsx';
import './App.css'; 
import SmokeyCursor from './src/components/Cursor.jsx'; 

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={isDarkMode ? 'theme-dark' : 'theme-light'}>
      
      {/* change the color according to need*/}
      <SmokeyCursor backgroundColor={{ r: 1, g: 1, b: 1 }} />

      <Navbar toggleTheme={toggleTheme} />
      
      <Home />
      
    </div>
  );
}