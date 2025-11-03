import React from 'react';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="summary-cards">
        <div className="card">
          <h2>Total Income</h2>
          <p>$5,000</p> {/* Example data */}
        </div>
        <div className="card">
          <h2>Total Expenses</h2>
          <p>$2,500</p> {/* Example data */}
        </div>
        <div className="card">
          <h2>Remaining Balance</h2>
          <p>$2,500</p> {/* Example data */}
        </div>
      </div>

      <div className="charts">
        <div className="chart">
          <h3>Expense Categories</h3>
          {/* Placeholder for a pie chart */}
          <div className="chart-placeholder">Pie Chart</div>
        </div>
        <div className="chart">
          <h3>Monthly Trends</h3>
          {/* Placeholder for a line chart */}
          <div className="chart-placeholder">Line Chart</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
