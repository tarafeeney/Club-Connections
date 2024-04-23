import React from 'react';
import './messages.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';


const messages = () => {


  return (
    
    <div className="styles.v960">
      <div className ="message1Background"></div>
      <div className ="message2Background"></div>
      <div className="message3Background"></div>
      <div  className = "message4Background"></div>
      <span className="message1">rpiTennis: I love your club!</span>
      <span className="message2">rpiBand: I love your club!</span>
      <span className="message3">rpiEngineers: I love your club!</span>
      <span className="message4">rpiTheatre: I love your club!</span>
      <div className="messageBackground"></div>
      <span className="message">Messages</span>
      <div className="header"></div>
      <span className="profile"> <Link to="/profile">Profile</Link></span> 
      <span className="feed"> <Link to="/feed">Feed</Link></span>
      <div className="logoutBackground"></div>
      <span className="logoutTxt">Logout</span>
      <span className="headerText">ClubConnections</span>
    </div>
  );
}

export default messages;
