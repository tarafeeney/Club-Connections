import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MicrosoftLoginButton = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get('token');
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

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
        <button className="btn btn-primary" onClick={handleLogoutClick}>
          Logout
        </button>
      ) : (
        <button className="btn btn-primary" onClick={handleLoginClick}>
          Login with Microsoft
        </button>
      )}
    </div>
  );
};

export default MicrosoftLoginButton;
