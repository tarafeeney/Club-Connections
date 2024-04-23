import React, { useState, useEffect } from "react";
import { MessageList } from "react-chat-elements"
import "react-chat-elements/dist/main.css";
import "../pages/Messages.css"

function MessagesView({ user, thread }) {
  async function getThreadMessages(threadId) {
    const res = await fetch(`/api/threads/${threadId}`, {
      method: 'GET',
    });
    return await res.json();
  }

  async function sendMessage(user, thread, messageText) {
    const body = {
      messageText: messageText,
      sender: {
        id: user.id,
        type: user.type,
      },
      recipient: {
        id: thread.otherParticipant.id,
        type: thread.otherParticipant.type,
      },
    };

    const res = await fetch(`/api/threads/${thread.id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      // refresh messages
      setMessages(await getThreadMessages(thread.id));

      // reset message field
      setMessageText('');
    }
  }

  async function handleSubmit(e, user, thread) {
    e.preventDefault();

    // get message text from form
    const form = e.target;
    const formData = new FormData(form);
    const messageText = Object.fromEntries(formData.entries()).messageText;

    await sendMessage(user, thread, messageText);
  }

  function formatMessages(user, messages) {
    return messages.map((message) => {
      const isFromThisUser = message.senderId === user.id && message.sender.type === user.type;
      return {
        position: isFromThisUser ? 'right' : 'left',
        text: message.text,
        title: message.sender.name,
        type: 'text',
      };
    });
  }

  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (thread !== null) {
        setMessages(await getThreadMessages(thread.id));
      }
    };

    fetchData(); 

    const intervalId = setInterval(fetchData, 1000); 

    return () => clearInterval(intervalId); 
  }, [thread]);

  return (
    <>
      <MessageList
        className='message-list'
        lockable={true}
        toBottomHeight={'100%'}
        dataSource={formatMessages(user, messages)}
      />
      {thread !== null && (
  <form onSubmit={(e) => handleSubmit(e, user, thread)}>
    <input
      type="text"
      placeholder="Send a message"
      name="messageText"
      value={messageText}
      onChange={(e) => setMessageText(e.target.value)}
      className="message-input"
    />
    <button type="submit" className="send-button">Send</button>
  </form>
)}

    </>
  );
}

export default MessagesView;

