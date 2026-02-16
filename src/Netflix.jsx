import React from "react";
import "./Netflix.css";

function Netflix() {
  return (
    <nav className="navbar">
      <h2 className="logo">NETFLIX</h2>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Movies</a></li>
        <li><a href="#">Series</a></li>
        <li><a href="#">Subscription</a></li>
      </ul>
    </nav>
  );
}

export default Netflix;
