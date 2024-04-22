import React from 'react';

function Navbar(){
    return(
        <div id='navbar'>
            <button><a href='/profile'>Profile</a></button>   
            <button>Feed</button>
            <button>Messages</button>
            <button id='log-out'>Log Out</button>
        </div>
    )
}

export default Navbar;
