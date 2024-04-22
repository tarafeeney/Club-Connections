import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import FullClubCard from '../components/FullClubCard';

function ClubsSpecific() {
  let { id } = useParams();
  console.log(id);
  const [club, setClub] = useState();

  useEffect(() => {
    console.log(`./db/api/clubs/cid/${id}`)
    fetch(`./db/api/clubs/cid/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        console.log("response: ", response);
        return response.document;
      })
      .then(data => {
        console.log('Successfully got Data!');
        console.log(data);
        setClub(data); // Wrap single club data in an array
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
        setClub(); // Set empty array to trigger rendering of 404 message
      });
  }, []);
  console.log(club);
  return (
    <FullPage>
      
          <FullClubCard
            key={club.id}
            name={club.name}
            logo={club.logo}
            officers={club.officers}
            members={club.members}
            posts={club.posts}
            announcements={club.announcements}
            bio={club.bio}
            cid={club.cid}
          />
    </FullPage>
  );
}

export default ClubsSpecific;
