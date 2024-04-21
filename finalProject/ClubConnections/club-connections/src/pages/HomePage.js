import React from 'react';
import FullPage from '../components/FullPage';
// import MakePost from '../components/MakePost'
// import DisplayPosts from '../components/DisplayPosts';
import MakeAnnouncements from '../components/MakeAnnouncements';
function HomePage() {
  return (
    <FullPage>
      <h1>Welcome to Club Connections!</h1>
      <p>This is the home page content.</p>
      <MakeAnnouncements />
    </FullPage>
    
  );
}

export default HomePage;
