import React from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import MakePost from '../components/MakePost'
import DisplayPosts from '../components/DisplayPosts';
import MakeAnnouncements from '../components/MakeAnnouncements';
import DisplayAnnouncements from '../components/DisplayAnnouncements';

function ClubAdmin() {
  // Using useParams hook to extract 'cid' from the route parameter
  const { cid } = useParams();

  return (
    <FullPage>
      {/* Pass the cid as a prop to MakeAnnouncements and DisplayAnnouncements */}
      <DisplayPosts userClubsSet={new Set([cid])} />
      <MakePost userClubSet={new Set([cid])}/>
      <DisplayAnnouncements userClubSet={new Set([cid])}/>
      <MakeAnnouncements userClubSet={new Set([cid])}/>
    </FullPage>
  );
}

export default ClubAdmin;
