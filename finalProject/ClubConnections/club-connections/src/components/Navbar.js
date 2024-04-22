import { Link } from 'react-router-dom';
function Navbar(){
    return(
        <div id='navbar'>
            <Link to="/profile">Profile</Link>
            <Link to="/messages">Messages</Link>
            <Link to="/feed">Feed</Link>
            <button id='log-out'>Log Out</button>
        </div>
    )
}

export default Navbar;
