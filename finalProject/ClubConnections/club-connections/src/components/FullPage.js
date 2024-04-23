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
        {children}
        <Footer />
        {/* <div className='down header'>
          <Header></Header>
        </div>
        <div className='down content'>
          {children}
        </div>
        <div className='down footer'>
          <Footer></Footer>
        </div> */}
      </div>
    </div>
  );
}

export default FullPage;
