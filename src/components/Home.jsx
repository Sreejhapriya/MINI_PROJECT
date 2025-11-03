import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="image-section"></div> {/* This is where the background image goes */}
      <div className="content-section">
        <div>
          <h1>Welcome to Personal Expense Tracker</h1>
          <p>Your smart solution for managing expenses and budgeting.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
