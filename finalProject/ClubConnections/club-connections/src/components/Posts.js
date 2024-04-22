import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './App.css';
import FullPage from './components/FullPage';

function Setup(data) {
  // const items = [];

  // for (i = 0; i < data.length; i++) {
  //   items.push(
  //     <>
  //     <div id={`post${i}`}>
  //       <label>Title:</label>
  //       <p>{`${data}`}</p>
  //     </div>
  //     </>
  //   )
  // }
}

function Posts() {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetch(`/api/posts`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setPageData(data);
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
      });
  });

  return (
    <FullPage>
      
    </FullPage>
  );
}

export default Posts;