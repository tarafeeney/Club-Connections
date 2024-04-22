import React from 'react';
import Header from './Header';
import Footer from './Footer';

function FullPage({ children }) {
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
