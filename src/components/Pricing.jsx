import React from 'react';
import './Pricing.css';

function Pricing() {
  return (
    <div className="pricing-container">
      <h1>Get the access to</h1>
      <h2>all money saving features</h2>
      <p>Choose your plan</p>
      <div className="plan-selection">
        <button className="plan-btn monthly-btn">Monthly plan</button>
        <button className="plan-btn yearly-btn">
          Yearly plan
          <span className="save-badge">Save 37%</span>
        </button>
      </div>
    </div>
  );
}

export default Pricing;
