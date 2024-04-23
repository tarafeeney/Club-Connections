import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

function Header() {
    return (
        <header id='header'>
            <h1><Link to="/">ClubConnections</Link></h1>
            <Navbar />
        </header>
    );
}

export default Header;
