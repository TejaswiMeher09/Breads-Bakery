import { useState } from "react";
import {Link} from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">BAKERY</div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
       {menuOpen ? "✖️" : "☰"}
      </button>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
  <li>
    <Link to="/">Bakery</Link>
  </li>

  <li className="dropdown">
  Pages

  <ul className="dropdown-menu">
    <li>
      <Link to="/about">About Us</Link>
    </li>

    <li>
      <Link to="/landing">Landing</Link>
    </li>
  </ul>
</li>

  <li>
    <a href="#contact">Contact</a></li>
</ul>

      <div className="icons">
        <span>🔍</span>
        <span>🛒</span>
      </div>

    </nav>
  );
}

export default Navbar;