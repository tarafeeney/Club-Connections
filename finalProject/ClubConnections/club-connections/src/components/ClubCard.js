import React from 'react';
import { Link } from 'react-router-dom';

function ClubCard({ name, logo, officers, members, posts, announcements, bio, cid }) {
  return (
    <div className="club-card max-w-md bg-white shadow-xl rounded-lg overflow-hidden m-4">
      <Link to={`/clubs/${cid}`}>
        <div className="photo-wrapper p-2">
          <img className="w-32 h-32 rounded-full mx-auto" src={logo} alt={name} />
        </div>
      </Link>
      <div className="p-2 text-center">
        <div className='text-center text-xl text-gray-900 font-medium leading-8'><Link to={`/clubs/${cid}`}>{name}</Link></div>
        <h4 className="text-center text-small text-gray-900 italic font-small leading-8">"{bio}"</h4>
        <div className="text-center text-xs">
          <h3 className='font-semibold'>Officers:</h3>
          <p className='text-gray-400'>{officers.join(', ')}</p>
          <h3 className='font-semibold'>Members:</h3>
          <p className='text-gray-400'> {members.join(', ')}</p>
          <h3 className='font-semibold'>Posts:</h3>
          <p className='text-gray-400'>{posts.join(', ')}</p>
          <h3 className='font-semibold'>Announcements:</h3>
          <p className='text-gray-400'>{announcements.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}

export default ClubCard;

