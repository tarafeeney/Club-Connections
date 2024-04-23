import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function FullPage({ children }) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get('token');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    }
  }, [token]);
  
  return (
    <div className='box'>
      <div className='box-container'>
        <Header />
        <div className='midpage-content'>
          {children}
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default FullPage;
