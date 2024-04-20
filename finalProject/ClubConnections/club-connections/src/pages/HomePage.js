import React from 'react';
import FullPage from '../components/FullPage';
import MakePost from '../components/MakePost'
function HomePage() {
  return (
    <FullPage>
      <h1>Welcome to Club Connections!</h1>
      <p>This is the home page content.</p>
      <MakePost />
    </FullPage>
    
  );
}

export default HomePage;
