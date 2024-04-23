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
  const token = localStorage.getItem('token');
  const tokenData = JSON.parse(atob(token.split('.')[1]));
  const sid = tokenData.sid; // Assuming the token contains an 'officer' field with club names
  // const sid = "robbh"
  return (
    <FullPage>
      {/* Pass the cid as a prop to MakeAnnouncements and DisplayAnnouncements */}
      <DisplayPosts cid={cid}/>
      <MakePost cid={cid} sid={sid}/>
      <DisplayAnnouncements userClubSet={new Set([cid])}/>
      <MakeAnnouncements userClubSet={new Set([cid])}/>
    </FullPage>
  );
}

export default ClubAdmin;


