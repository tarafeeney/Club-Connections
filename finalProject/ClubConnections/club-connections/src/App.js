import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

// Different Pages
import Posts from './pages/Posts';
import HomePage from './pages/HomePage';
import Clubs from './pages/Clubs';
import Students from './pages/Students';
import Announcements from './pages/Announcements';
// import PostCalendar from './pages/PostCalendar';
import Profile from './pages/Profile';
import Feed from './pages/Feed';

import ClubsSpecific from './pages/ClubsSpecific';
import StudentsSpecific from './pages/StudentsSpecific';
import AnnouncementsSpecific from './pages/AnnouncementsSpecific';
import PostsSpecific from './pages/PostsSpecific';
import Messages from './pages/Messages';
//import Profile from './pages/profile';
// import ProfilePage from './pages/ProfilePage';
import LogIn from './pages/LogIn';

import './App.css';

// The App
function App() {
  useEffect(() => {
    const checkTokenExpiration = () => {
      const token = localStorage.getItem('token');
      if (token) {
        const tokenData = JSON.parse(atob(token.split('.')[1]));
        const expirationTime = tokenData.exp * 1000;
        if (expirationTime < Date.now()) {
          localStorage.removeItem('token');
          window.location.href = '/logout';
        }
      }
    };

    checkTokenExpiration();
  }, []);

  return (
    <Router>
      <Routes>
        <Route exact path='/' element={<HomePage />} />
        <Route exact path='/clubs' element={<Clubs />} />
        <Route exact path='/students' element={<Students />} />
        <Route exact path='/profile' element={<Profile />} />
        <Route exact path='/announcements' element={<Announcements />} />
        <Route exact path='/posts' element={<Posts />} />
        <Route exact path='/clubs/:id' element={<ClubsSpecific />} />
        <Route exact path='/students/:id' element={<StudentsSpecific />} />
        <Route exact path='/announcements/:id' element={<AnnouncementsSpecific />} />
        <Route exact path='/posts/:id' element={<PostsSpecific />} />
        <Route exact path='/messages' element={<Messages />} />
        {/* <Route exact path='/profile' element={<ProfilePage />} /> */}
        <Route exact path='/feed' element={<Feed />} />
        <Route exact path='/login' element={<LogIn />} />
      </Routes>
    </Router>
  );
}

export default App;
