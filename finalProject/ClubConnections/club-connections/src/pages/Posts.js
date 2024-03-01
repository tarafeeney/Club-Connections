import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import PagesPost from './PagesPost'


function clubPost(data) {
  if (data.length !== 0) {
    const items = [];

    for (let i = 0; i < data.length; i++) {
      items.push(
        <>
        <p>{`${data[i]}`}</p>
        </>
      )
    }

    return (
      <>
      <label>Club(s):</label>
      {items}
      </>
    );
  } else {
    return (
      <>
      </>
    );
  }
}

function Setup(data) {
  if (!data || data.length === 0) {
    return null;
  }

  return data.map((item, index) => (
    <div key={index}>
      <div id={`post${index}`}>
        <label>Title:</label>
        <p>{item['title']}</p>
        <label>User:</label>
        <p>{item['userPost']}</p>
        <label>Description:</label>
        <p>{item['description']}</p>
        {clubPost(item['clubPost'])}
      </div>
      <br />
    </div>
  ));
}

function Posts() {
  const [data, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/posts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Succesfully got Data!');
        console.log(data);
        setPageData(data);
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
      });
  }, []);

  return (
    <FullPage>
      <PagesPost></PagesPost>
      <br></br>
      {Setup(data)}
    </FullPage>
  );
}

export default Posts;