import React from 'react';
import { Link } from 'react-router-dom';

function ClubCard({ name, logo, bio, cid, joined }) {
  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  // Function to ensure the string ends with a period
  const ensurePeriod = (string) => {
    if (!string.endsWith('.')) {
      return string + '.';
    }
    return string;
  };

  return (
    <div className="club-card max-w-md bg-white shadow-xl rounded-lg overflow-hidden m-4">
      <Link to={`/clubs/${cid}`}>
        <div className="photo-wrapper p-2">
          <img className="w-32 h-32 rounded-full mx-auto" src={logo} alt={name} />
        </div>
      </Link>
      <div className="p-10 text-center">
        {joined ? (
          <div className='text-center font-semibold text-xl text-red-900 font-xl leading-8'><Link to={`/clubs/${cid}`}>{name}</Link></div>
        ) : (
          <div className='text-center font-semibold text-xl text-gray-900 font-xl leading-8'><Link to={`/clubs/${cid}`}>{name}</Link></div>
        )}
        <h4 className="text-center text-small text-gray-900 italic font-small leading-8">"{ensurePeriod(capitalizeFirstLetter(bio))}"</h4>
      </div>
    </div>
  );
}

export default ClubCard;
