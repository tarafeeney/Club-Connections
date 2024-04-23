import React, { useState, useEffect } from "react";
import './Messages.css';
import MessagesView from "../components/MessagesView";
import ThreadsList from "../components/ThreadsList";
import FullPage from '../components/FullPage';

/**
  * user is object with keys: id, type
  * id is sid or cid
  * type is either 'student' or 'club'
  */
function Messages({ userId, userType }) {

  const [selectedThread, setSelectedThread] = useState(null);
  const [threads, setThreads] = useState([]); // State to store the list of threads

  return (
    <FullPage>
      {userId !== null && userType !== null && <div className="container" class="container">
        <div className="threadList" class="threadList">
          <ThreadsList user={{ id: userId, type: userType }} onSelectThread={setSelectedThread} />
        </div>
        <div className="focusedThread" class="focusedThread">
          <MessagesView user={{ id: userId, type: userType }} thread={selectedThread} />
        </div>
      </div>}
    </FullPage>
  );
}

export default Messages;
