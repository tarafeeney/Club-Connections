import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import FullClubCard from '../components/FullClubCard';

function ClubsSpecific() {
  let { id } = useParams();
  console.log(id);
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetch(`/api/clubs/${encodeURIComponent(id)}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Successfully got Data!');
        console.log(data);
        setClubs([data]); // Wrap single club data in an array
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
        setClubs([]); // Set empty array to trigger rendering of 404 message
      });
  }, []);

  return (
    <FullPage>
      {clubs.length > 0 ? (
        clubs.map((club, index) => (
          <FullClubCard
            key={index}
            logo={club.logo}
            name={id}
            officers={club.officers}
            members={club.members}
            posts={club.posts}
            announcements={club.announcements}
            bio={club.bio}
            cid={club.cid}
          />
        ))
      ) : (
        <h1>404 Error! Please put in a proper club!</h1>
      )}
    </FullPage>
  );
}

export default ClubsSpecific;
