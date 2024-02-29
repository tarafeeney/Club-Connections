import React from 'react';

function Navbar(){
    return(
        <div id='navbar'>
            <button>Profile</button>
            <button>Feed</button>
            <button>Messages</button>
            <button id='log-out'>Log Out</button>
        </div>
    )
}

export default Navbar;