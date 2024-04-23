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

  const [selectedThread, setSelectedThread] = useState(null);
  const [threads, setThreads] = useState([]); // State to store the list of threads

  // change this eventually
  const user = useMemo(() => {
    return {
      id: 'henrim3',
      type: 'student'
    };
  }, []);

  // Effect to set the selected thread to the first thread when the component mounts
  useEffect(() => {
    // Check if there are threads available and if no thread is selected yet
    console.log(threads.length);
    if (threads.length > 0) {
      setSelectedThread(threads[0]);
    }
  }, [threads, selectedThread]);

  return (
    <FullPage>
      <div className="container" class="container"> 
        <div className="threadList" class="threadList">
          <ThreadsList user={user} threads={threads} onSelectThread={setSelectedThread} />
        </div>
        <div className="focusedThread" class="focusedThread">
          <MessagesView user={{ id: user.id, type: user.type }} thread={selectedThread} />
        </div>
      </div>
    </FullPage>
  );
}

export default Messages;

