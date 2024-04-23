import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import FullClubCard from '../components/FullClubCard';

function ClubsSpecific() {
  const { id } = useParams();
  const [clubData, setClubData] = useState(null);

  useEffect(() => {
    const fetchClubData = async () => {
      try {
        console.log('Club ID:', id); // Add console log to check id value
        const response = await fetch(`/db/api/clubs/cid/${id}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        // const data = await response.json();
        console.log('Successfully got Data!', data);
        if (data && data.document) {
          setClubData(data.document);
        } else {
          console.error('Invalid server response:', data);
        }
      } catch (error) {
        console.error('Error fetching club data:', error);
      }
    };

    fetchClubData();
  }, [id]);

  return (
    <FullPage>
      {clubData && (
        <FullClubCard
          name={clubData.name}
          logo={clubData.logo}
          officers={clubData.officers}
          members={clubData.members}
          posts={clubData.posts}
          announcements={clubData.announcements}
          bio={clubData.bio}
          cid={clubData.cid}
        />
      )}
    </FullPage>
  );
}

export default ClubsSpecific;
