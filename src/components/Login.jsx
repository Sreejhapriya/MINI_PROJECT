import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState(''); // State for managing login status
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    fetch('http://localhost:5000/users')
      .then(response => response.json())
      .then(users => {
        const user = users.find(user => user.email === email && user.password === password);
        if (user) {
          setLoginStatus('Login successful! Redirecting to the dashboard...'); // Set success message
          setTimeout(() => {
            navigate('/dashboard'); // Redirect to dashboard after a short delay
          }, 2000); // 2-second delay before redirecting
        } else {
          setLoginStatus('Invalid email or password'); // Set error message
        }
      })
      .catch(error => console.error('Error:', error));
  };

  return (
    <div className="login-container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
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
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <Link to="/signup">Sign Up</Link></p> {/* Link to signup page */}
      
      {/* Display the login status message */}
      {loginStatus && <p className="login-status">{loginStatus}</p>}
    </div>
  );
}

export default Login;
