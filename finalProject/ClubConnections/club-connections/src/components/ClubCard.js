import React from 'react';
import { Link } from 'react-router-dom';

function ClubCard({ name, logo, officers, members, posts, announcements, bio }) {
  return (
    <div className="club-card max-w-md bg-white shadow-xl rounded-lg overflow-hidden m-4">
      <div className="photo-wrapper p-2">
        <img className="w-32 h-32 rounded-full mx-auto" src={logo} alt={name} />
      </div>
      <div className="p-2 text-center">
        <Link to={`/clubs/${encodeURIComponent(name)}`} className="text-xl text-gray-900 font-medium leading-8">
          {name}
        </Link>
        <h2 className="text-center text-xl text-gray-900 italic font-medium leading-8">{bio}</h2>
        <div className="text-center text-gray-400 text-xs font-semibold">
          <h3>Officers:</h3><p>{officers.join(', ')}</p>
          <h3>Members:</h3><p>{members.join(', ')}</p>
          <h3>Posts:</h3><p>{posts.join(', ')}</p>
          <h3>Announcements:</h3><p>{announcements.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}

export default ClubCard;

