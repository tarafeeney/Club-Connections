import React from 'react';

const MicrosoftLoginButton = () => {
  const handleLoginClick = () => {
    window.location.href = '/auth/microsoft';
  };

  const handleLogoutClick = () => {
    // Gets rid of the token.
    localStorage.removeItem('token');

    window.location.href = '/logout';
  };

  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <div>
      {isLoggedIn ? (
        <button id='log-in' className="btn btn-primary" onClick={handleLogoutClick}>
          Logout
        </button>
      ) : (
        <button id='log-in' className="btn btn-primary" onClick={handleLoginClick}>
          Microsoft Log In
        </button>
      )}
    </div>
  );
};

export default MicrosoftLoginButton;
