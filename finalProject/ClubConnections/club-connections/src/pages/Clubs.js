import React, { useState, useEffect } from 'react';
import FullPage from '../components/FullPage';
import ClubCard from '../components/ClubCard'; // Import your ClubCard component

import $ from 'jquery'; // If you're using jQuery

function Clubs() {
  const [clubsData, setClubsData] = useState([]);

  useEffect(() => {
    fetch('./db/api/clubs')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Successfully got Data!', data);
        // Assuming `data` is an array of club IDs
        fetchClubDetails(data.id);
      })
      .catch(error => {
        console.error('Error fetching clubs data:', error);
      });
  }, []);

  const fetchClubDetails = (clubIds) => {
    Promise.all(clubIds.map(id =>
      $.ajax({
        type: 'GET',
        url: `./db/api/clubs/${id}`,
        dataType: 'json'
      }).then(response => {
        // Assuming 'response.document' has the necessary data
        return response.document; // Return the full document
      }).catch(error => {
        console.error(`Error fetching details for club ${id}:`, error);
        return null; // Skip this club if there's an error
      })
    )).then(clubs => {
      // Filter out null values in case of any errors
      setClubsData(clubs.filter(club => club !== null));
    });
  };

  return (
    <FullPage>
      <div className="club-cards-container">
        {clubsData.map((club, index) => (
          <ClubCard
            key={index}
            joined={club.joined}
            name={club.name}
            logo={club.logo}
            officers={club.officers}
            members={club.members}
            posts={club.posts}
            announcements={club.announcements}
            bio={club.bio}
            cid={club.cid}
          />
        ))}
      </div>
    </FullPage>
  );
}
export default Clubs;
