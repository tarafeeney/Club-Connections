import React, { useState, useEffect } from "react";
import ThreadCard from "./ThreadCard";

function ThreadsList({ user, onSelectThread }) {
  async function getUserThreads({ id, type }) {
    const res = await fetch(`/api/threads/?id=${id}&type=${type}`, {
      method: 'GET',
    });
    return (await res.json()).map((thread) => {
      // figure out which participant is not this user
      if (thread.participant1.id === id && thread.participant1.type === type) {
        thread.otherParticipant = thread.participant2;
        delete thread.participant1;
        delete thread.participant2;
      } else {
        thread.otherParticipant = thread.participant1;
        delete thread.participant1;
        delete thread.participant2;
      }
      return thread;
    });
  }

  const [threads, setThreads] = useState([]);

  useEffect(() => {
    const setup = async () => {
      setThreads(await getUserThreads(user));
    }

    setup();
  }, [user]);

  return (
    <>
      {threads.map((thread) => {
        return <ThreadCard thread={thread} onSelectThread={onSelectThread} />;
      })}
    </>
  );
}

export default ThreadsList;
