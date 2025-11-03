import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // State for success message
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Fetch existing users to check for duplicate emails
    fetch('http://localhost:5000/users')
      .then(response => response.json())
      .then(users => {
        if (users.find(user => user.email === email)) {
          alert('Email already registered!');
        } else {
          // Add new user to db.json
          const newUser = { id: Date.now().toString(), email, password };
          fetch('http://localhost:5000/users', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser),
          })
          .then(() => {
            setSuccessMessage('Signup successful! Redirecting to login...'); // Set success message
            setTimeout(() => {
              navigate('/login'); // Redirect to login page after a short delay
            }, 2000); // 2-second delay
          })
          .catch(error => console.error('Error:', error));
        }
      });
  };

  return (
    <div className="signup-container">
      <h1>Sign Up</h1>
      <form onSubmit={handleSignup}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Sign Up</button>
      </form>
      {successMessage && <p className="success-message">{successMessage}</p>} {/* Display success message */}
    </div>
  );
}

export default Signup;
