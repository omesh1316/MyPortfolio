import React, { useState } from "react";
import "../styles/navbar.css";

const Navbar = ({ onHomeClick, onProjectsClick, onSkillsClick, onContactClick }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">MyPortfolio</div>

      {/* Desktop Menu */}
      <ul className="nav-links">
        <li onClick={onHomeClick}>Home</li>
        <li onClick={onProjectsClick}>Projects</li>
        <li onClick={onSkillsClick}>Skills</li>
        <li onClick={onContactClick}>Contact</li>
      </ul>

      {/* Mobile Menu Icon */}
      <div className="mobile-menu-icon" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="mobile-nav">
          <li onClick={() => { onHomeClick(); setOpen(false); }}>Home</li>
          <li onClick={() => { onProjectsClick(); setOpen(false); }}>Projects</li>
          <li onClick={() => { onSkillsClick(); setOpen(false); }}>Skills</li>
          <li onClick={() => { onContactClick(); setOpen(false); }}>Contact</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
