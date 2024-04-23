import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FullPage from '../components/FullPage';
import DisplayPosts from '../components/DisplayPosts';
import DisplayAnnouncements from '../components/DisplayAnnouncements';
function HomePage() {
  return (
    <FullPage>
      <h1>Welcome to Club Connections!</h1>
      <p>This is the home page content.</p>
      <DisplayPosts />
      <DisplayAnnouncements />
    </FullPage>
    
  );
}

export default HomePage;
