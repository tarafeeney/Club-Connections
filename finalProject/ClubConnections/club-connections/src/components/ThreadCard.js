import "../pages/Messages.css";

function ThreadCard({ thread, onSelectThread }) {
  return (
    <button type="button" className="thread-button" onClick={() => onSelectThread(thread)}>
      {thread.otherParticipant.name}
    </button>

  );
}

export default ThreadCard;
