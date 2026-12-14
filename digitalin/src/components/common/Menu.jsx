import React from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import 'bootstrap/dist/css/bootstrap.min.css'; 

export default function Menu() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="dark" id="dropdown-basic">
        MENU
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/home">HOME</Dropdown.Item>
        <Dropdown.Item href="#/about">ABOUT</Dropdown.Item>
        <Dropdown.Item href="#/services">SERVICES</Dropdown.Item>
        <Dropdown.Item href="#/portfolio">PORTFOLIO</Dropdown.Item>
        <Dropdown.Item href="#/blogs">BLOGS</Dropdown.Item>
        <Dropdown.Item href="#/trends">TRENDS</Dropdown.Item>
        <Dropdown.Item href="#/awards">AWARDS</Dropdown.Item>
        <Dropdown.Item href="#/contact">CONTACT</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}