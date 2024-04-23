import React, { useState, useEffect, useMemo } from "react";
import './Messages.css';
import MessagesView from "../components/MessagesView";
import ThreadsList from "../components/ThreadsList";
import FullPage from '../components/FullPage';

function Messages() {
  function formEventToJson(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = Object.fromEntries(formData.entries());
    console.log(res);
    return res;
  }

function Messages() {
  function formEventToJson(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = Object.fromEntries(formData.entries());
    console.log(res);
    return res;
  }

  const [selectedThread, setSelectedThread] = useState(null);

  // change this eventually
  const user = useMemo(() => {
    return {
      id: 'henrim3',
      type: 'student'
    };
  }, []);


  return (

    <FullPage>
      <div className="container" class="container"> 
      <div className="threadList" class = "threadList">
        <ThreadsList user={user} onSelectThread={setSelectedThread} />
      </div>
      <div className="focusedThread" class = "focusedThread">
        <MessagesView user={{ id: user.id, type: user.type }} thread={selectedThread} />
      </div>
      </div>
    </FullPage>
  );
}

export default Messages;

/*<FullPage>
  <div className="styles.v960">
    <div className="message1Background"></div>
    <div className="message2Background"></div>
    <div className="message3Background"></div>
    <div className="message4Background"></div>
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
</FullPage>*/
