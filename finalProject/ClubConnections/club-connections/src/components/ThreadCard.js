function ThreadCard({ thread, onSelectThread }) {
  return (
    <button type="button" style={{"display": "block"}} onClick={() => onSelectThread(thread)}>
      {thread.otherParticipant.name}
    </button>
  );
}

export default ThreadCard;
