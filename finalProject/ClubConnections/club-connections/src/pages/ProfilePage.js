import React, { useState } from 'react';
import FullPage from "../components/FullPage";
import ProfileCard from '../components/ProfileCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
function ProfilePage(){
    return(
        <div>
            <Header />
            <ProfileCard />
            <Footer />
        </div>
    )
}

export default ProfilePage;