import React, { useState } from "react";
import './Messages.css';
import MessagesView from "../components/MessagesView";
import ThreadsList from "../components/ThreadsList";
import FullPage from '../components/FullPage';

function Messages({ userId, userType }) {
  const [selectedThread, setSelectedThread] = useState(null);
  const [clubId, setClubId] = useState("");

  async function createNewThread(userId, userType, clubId) {
    await fetch('/api/threads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        participant1: {
          id: userId,
          type: userType,
        },
        participant2: {
          id: clubId,
          type: 'club',
        },
      }),
    });
    window.location.reload();
  }

  // Update setClubId to handle event properly
  const handleClubIdChange = (event) => {
    setClubId(event.target.value);
  };

  return (
    <FullPage>
      {userId !== null && userType !== null && <div className="container" class="container">
        <div className="threadList" class="threadList">
          <div className="newThreadSection">
            <label>
            Create new thread:
              <input type="text" placeholder="Club ID" onChange={handleClubIdChange}></input>
            </label>
            <button onClick={() => createNewThread(userId, userType, clubId)}>Create</button>
          </div>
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

