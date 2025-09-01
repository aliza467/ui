import React from "react";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Left Links */}
      <ul className="nav-links left">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Test</a></li>
        <li><a href="#">Health Packages</a></li>
      </ul>

      {/* Center Logo */}
      <div className="nav-logo">
        <img src="/logo.png" alt="Logo" />
      </div>

      {/* Right Links */}
      <ul className="nav-links right">
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Home Collections</a></li>
        <li><a href="#">FAQ</a></li>
        <li>
          <button className="contribute-btn">Contribute</button>
        </li>
      </ul>
    </nav>
  );
}


