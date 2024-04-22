import { Link } from 'react-router-dom';
import Login from './Login';
import React from 'react';

function Navbar(){
    return(
        <div id='navbar'>
            <Link to="/profile">Profile</Link>
            <Link to="/messages">Messages</Link>
            <Link to="/feed">Feed</Link>
            <Login></Login>
        </div>
    )
}

export default Navbar;
