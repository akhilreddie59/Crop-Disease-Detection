import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css"; 
import logo from "../assets/crop.png";
 // Add logo inside assets

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Agrios Logo" />

      </div>
      <ul className="nav-links">
        <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/crops">Crops</NavLink></li>
        <li><NavLink to="/community">Community</NavLink></li>
      </ul>
      <button className="scan-btn">Gallery</button>
    </nav>
  );
};

export default Navbar;
