import React from 'react';
import './CSSStuff/feed.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

const Feed = () => {
  return( 
    <div>
        <div className="feedBackground"></div>
        <span className="feed">Your Feed</span>
        <div className="photo1B"></div>
        <div className="photo2B"></div>
        <div className="photo3B"></div>
        <div className="photo332"></div>
        <div className="photo2B2"></div>
        <div className="photo1"></div>
        <span className="photo1At">@rpirobotics</span>
        <span className="post2Txt">Looking for someone with experience in web design!</span>
        <div className="collabBackground"></div>
        <span className="photo2txt">Collaboration Alert</span>
        <span className="photo3At">@rpiorchestra</span>
        <span className="photo2At">@rpiEngineers</span>
        <div className="photo3"></div>
        <div className="header"></div>
        <span className="profileTxt">Profile</span>
        <span className="messageTxt">Messages</span>
        <div className="logoutBackgriund"></div>
        <span className="logoutTxt">Logout</span>
        <span className="headerTxt">ClubConnections</span>
  </div>
  );
}
export default Feed;