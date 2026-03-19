import React, { useState } from 'react';
import './App.css';

// Dashboard Component (Shown after successful login)
const Dashboard = ({ username, onLogout }) => {
  return (
    <div className="container fade-in">
      <div className="avatar-circle">J</div>
      <h1>Dashboard</h1>
      <p>Welcome back, <strong>{username}</strong>!</p>
      <p className="status-text">System Status: <span className="online-dot"></span> Online</p>
      <button className="btn-logout" onClick={onLogout}>Logout</button>
    </div>
  );
};

// Login Form Component
const LoginForm = ({ onLogin, loginError }) => {
  const [userInp, setUserInp] = useState('');
  const [passInp, setPassInp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    onLogin(userInp, passInp);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    // Request #3: Pleb Developer Popup
    alert("feature currently in progress, sorry - pleb developer XD");
  };

  return (
    <div className="container">
      {/* Request #2: Welcome! header */}
      <h1 className="welcome-title">Welcome!</h1>
      <p className="subtitle">Login to your account</p>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Username" 
            value={userInp}
            onChange={(e) => setUserInp(e.target.value)}
            className={loginError ? 'error-border' : ''}
          />
        </div>
        <div className="input-group">
          <input 
            type="password" 
            placeholder="Password" 
            value={passInp}
            onChange={(e) => setPassInp(e.target.value)}
            className={loginError ? 'error-border' : ''}
          />
        </div>
        
        <div className="form-footer">
          <a href="#" onClick={handleForgotPassword} className="forgot-link">Forgot password?</a>
        </div>

        {loginError && <p className="error-text">{loginError}</p>}
        <button type="submit" className="btn-login">Login</button>
      </form>

      {/* Surprise: Social Login Mockup */}
      <div className="social-divider">
        <span>or continue with</span>
      </div>
      <div className="social-icons">
        <button className="social-btn">G</button>
        <button className="social-btn">f</button>
        <button className="social-btn">𝕏</button>
      </div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeUser, setActiveUser] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (u, p) => {
    if (u === 'admin' && p === 'password123') {
      setIsLoggedIn(true);
      setActiveUser(u);
      setError('');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="main-wrapper">
      {isLoggedIn ? (
        <Dashboard username={activeUser} onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <LoginForm onLogin={handleLogin} loginError={error} />
      )}
    </div>
  );
}

export default App;