import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Login from './Login';

function Navbar() {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const tokenParam = searchParams.get('token');
    const storedToken = localStorage.getItem('token');
    const [token, setToken] = useState(tokenParam || storedToken);
    const [isLoggedIn, setIsLoggedIn] = useState(!!token);
    
    let tokenData;
    let admin;
    if (token) {
        tokenData = JSON.parse(atob(token.split('.')[1]));
        admin = tokenData.isAdmin;
    }

    return (
        <div id='navbar'>
            <Link to="/feed">Feed</Link>
            <Link to="/clubs">Clubs</Link>
            {isLoggedIn ? (
                <>
                <Link to="/profile">Profile</Link>
                <Link to="/messages">Messages</Link>
                </>
            ) : null}
            {admin ? (
                <Link to="/admin">Admin</Link>
            ) : (
                null
            )}
            <Login></Login>
        </div>
    );
}

export default Navbar;
