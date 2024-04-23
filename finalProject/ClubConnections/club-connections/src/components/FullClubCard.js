import React from 'react';
import { Link } from 'react-router-dom';
import ContactCard from './ContactCard'
import DisplayClubAnnouncements from './DisplayClubAnnouncements';
import DisplayClubPosts from './DisplayClubPosts';

const ClubButton = ({ clubName }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return null; // No token, so don't render the button
  }

  // Decode the token to get club information
  const tokenData = JSON.parse(atob(token.split('.')[1]));
  const clubs = tokenData.officer; // Assuming the token contains an 'officer' field with club names
  const admin = tokenData.isAdmin;

  // Check if the clubName is in the list of clubs
  if (clubs.includes(clubName) || admin) {
    return (
      <Link to={`/ClubAdmin/${clubName}`} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Admin
      </Link>
    );
  } else {
    return null; // Club not found in the user's clubs, so don't render the button
  }
};

function FullClubCard({ name, logo, officers, members, posts, announcements, bio, cid }) {
  return (
    <div className="flex justify-center">
      <div id='fullcard' className="club-card bg-white shadow-xl rounded-lg overflow-hidden m-4">
        <div className="photo-wrapper p-2">
          <img className="w-32 h-32 rounded-full mx-auto" src={logo} alt={name} />
        </div>
        <div className="p-10">
          <h3 className="text-center text-xl font-semibold font-medium leading-8">{name}</h3>
          <h4 className="text-gray-400 text-center text-small italic font-small leading-8 pb-10">"{bio}"</h4>
          <ClubButton clubName={`${cid}`} />
          <div className="flex justify-between text-xs font-semibold">
            <div className="w-1/2">
              <h3 className='font-semibold'>Officers:</h3>
              <p className='text-gray-400 pb-5'>{officers.join(', ')}</p>
              <h3 className='font-semibold'>Members:</h3>
              <p className='text-gray-400 pb-5'>{members.join(', ')}</p>
            </div>
            <div className="w-1/2">
              <h3 className='font-semibold'>Announcements:</h3>
              {/* <p className='text-gray-400'>{announcements.join(', ')}</p> */}
              <DisplayClubAnnouncements
                cid={cid}
              />

            </div>
          </div>
          <div className="mt-10">
            <h3 className='font-semibold'>Posts:</h3>
            {/* <p>{posts.join(', ')}</p> */}
            <DisplayClubPosts cid={cid}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FullClubCard;

