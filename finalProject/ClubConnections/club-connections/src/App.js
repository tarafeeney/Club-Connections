import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


// Different Pages
import HomePage from './pages/HomePage';
import Clubs from './pages/Clubs';
import Students from './pages/Students';
// import PostCalendar from './pages/PostCalendar';
import Profile from './pages/Profile';
import Feed from './pages/Feed';

import ClubsSpecific from './pages/ClubsSpecific';
import ClubAdmin from './pages/ClubAdmin';
import StudentsSpecific from './pages/StudentsSpecific';
// import AnnouncementsSpecific from './pages/AnnouncementsSpecific';
// import PostsSpecific from './pages/PostsSpecific';
import Messages from './pages/Messages'; //SHOULD BE CAPITALIZED
//import Profile from './pages/profile';
import Admin from './pages/Admin';

// import ProfilePage from './pages/ProfilePage';
import LogIn from './pages/LogIn';

import './App.css';

// The App
function App() {
  const [sid, setSid] = useState("");

  useEffect(() => {
    const checkTokenExpiration = () => {
      const token = localStorage.getItem('token');
      if (token) {
        const tokenData = JSON.parse(atob(token.split('.')[1]));
        setSid(tokenData.sid);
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
        <Route exact path='/clubs/:id' element={<ClubsSpecific />} />
        <Route exact path='/students/:id' element={<StudentsSpecific />} />
        <Route exact path='/messages' element={<Messages userId={sid} userType="student" />} />
        {/* <Route exact path='/profile' element={<ProfilePage />} /> */}
        <Route exact path='/feed' element={<Feed />} />
        <Route exact path='/login' element={<LogIn />} />
        <Route exact path='/ClubAdmin/:cid' element={<ClubAdmin />} />
        <Route exact path='/admin' element={<Admin />}/>
      </Routes>
    </Router>
  );
}

export default App;
