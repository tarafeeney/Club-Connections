import React, { useState, useEffect } from 'react';
import { redirect, useLocation } from 'react-router-dom';

const MicrosoftLoginButton = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tokenParam = searchParams.get('token');
  const storedToken = localStorage.getItem('token');
  const [token, setToken] = useState(tokenParam || storedToken);
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

  useEffect(() => {
    if (tokenParam && !storedToken) {
      // Set the token in local storage if it's in the URL but not stored yet
      localStorage.setItem('token', tokenParam);
      setToken(tokenParam);
      setIsLoggedIn(true);
      window.location.href = '/';
    }
  }, [tokenParam, storedToken]);

  const handleLoginClick = () => {
    window.location.href = '/auth/microsoft';
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    window.location.href = '/logout';
  };

  return (
    <div>
      {isLoggedIn ? (
        <button id='log-in' className="log-button" onClick={handleLogoutClick}>
          Logout
        </button>
      ) : (
        <button id='log-in' className="log-button" onClick={handleLoginClick}>
          Log In
        </button>
      )}
    </div>
  );
};

export default MicrosoftLoginButton;
