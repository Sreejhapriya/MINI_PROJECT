import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // You can style the navbar using CSS
import logo from '../components/Assets/logo.png'; // Adjust the path to your logo image


function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img src={logo} alt="Logo" className="navbar-logo" />
          Personal Expense Tracker
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contactus">ContactUs</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
      <div className="navbar-search">
        <input type="text" placeholder="Search..." />
        <button type="submit">Search</button>
      </div>
    </nav>
  );
}

export default Navbar;
