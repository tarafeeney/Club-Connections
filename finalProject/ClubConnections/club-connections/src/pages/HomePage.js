import React from 'react';
import FullPage from '../components/FullPage';
import DisplayPosts from '../components/DisplayPosts';
import DisplayAnnouncements from '../components/DisplayAnnouncements';

function HomePage() {
  let sid = null;  // Initialize sid as null to handle the case where no user is logged in

  // Attempt to retrieve and parse the token only if it exists
  const token = localStorage.getItem('token');
  if (token) {
    try {
      const tokenData = JSON.parse(atob(token.split('.')[1]));
      sid = tokenData.sid;  // Set sid if token is valid and parsed successfully
    } catch (error) {
      console.error('Error parsing token:', error);
      // Optionally handle errors or log them, e.g., token is malformed or not as expected
    }
  }

  return (
    <FullPage>
      <h1>Welcome to Club Connections!</h1>
      <p>This is the home page content.</p>
      <DisplayPosts sid={sid}/>  {/* Pass sid; it will be null if no user is logged in */}
      <DisplayAnnouncements />
    </FullPage>
  );
}

export default HomePage;