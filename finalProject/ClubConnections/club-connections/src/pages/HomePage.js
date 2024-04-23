import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FullPage from '../components/FullPage';
// import MakePost from '../components/MakePost'
// import DisplayPosts from '../components/DisplayPosts';
import MakeAnnouncements from '../components/MakeAnnouncements';
import DisplayAnnouncements from '../components/DisplayAnnouncements';
function HomePage() {
  return (
    <FullPage>
      <h1>Welcome to Club Connections!</h1>
      <p>This is the home page content.</p>
      <MakeAnnouncements />
      <DisplayAnnouncements />
    </FullPage>
    
  );
}

export default HomePage;
