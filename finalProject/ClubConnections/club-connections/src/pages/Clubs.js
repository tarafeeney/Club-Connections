import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import ClubCard from '../components/ClubCard'; // Import your ClubCard component

function Setup(data) {
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  return (
    <div className="club-cards-container">
      {Object.keys(data).map((key, index) => (
        <ClubCard
          key={index}
          name={key}
          logo={data[key]['logo']}
          officers={data[key]['officers']}
          members={data[key]['members']}
          posts={data[key]['posts']}
          announcements={data[key]['announcements']}
          bio = {data[key]['bio']}
          // cid = {data[key]['cid']}
        />
      ))}
    </div>
  );
}

function Clubs() {
  const [data, setPageData] = useState(null);

  useEffect(() => {
    fetch('db/api/clubs')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Successfully got Data!');
        console.log(data);
        setPageData(data);
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
      });
  }, []);

  return (
    <FullPage>
      {Setup(data)}
    </FullPage>
  );
}

export default Clubs;