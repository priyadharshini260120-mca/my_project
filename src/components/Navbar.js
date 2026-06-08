import React from 'react';

const Navbar = () => {
  return (
    <nav>
      <div className="logo">COLLEGE FEST 2026</div>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#events">Events</a></li>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#register">Register</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;