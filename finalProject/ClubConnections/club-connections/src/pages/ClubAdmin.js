import React from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import MakePost from '../components/MakePost'
import DisplayPosts from '../components/DisplayPosts';
import MakeAnnouncements from '../components/MakeAnnouncements';
import DisplayAnnouncements from '../components/DisplayAnnouncements';
import UpdateMembers from '../components/UpdateMembers';
import UpdateOfficers from '../components/UpdateOfficers';
import DeletePosts from '../components/DeletePosts';

function ClubAdmin() {
  // Using useParams hook to extract 'cid' from the route parameter
  const { cid } = useParams();
  const token = localStorage.getItem('token');
  const tokenData = JSON.parse(atob(token.split('.')[1]));
  const sid = tokenData.sid;
  return (
    <FullPage>
      {/* Pass the cid as a prop to MakeAnnouncements and DisplayAnnouncements */}
      <UpdateMembers cid={cid} />
      <UpdateOfficers cid={cid}/>
      <DisplayPosts cid={cid}/>
      <MakePost cid={cid} sid={sid}/>
      <DeletePosts cid={cid} />
      <DisplayAnnouncements cid={cid}/>
      <MakeAnnouncements cid={cid} sid={sid}/>
    </FullPage>
  );
}

export default ClubAdmin;