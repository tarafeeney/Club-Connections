import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';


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

function Setup(data, id) {
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <>
    <div id={`post${id}`}>
      <label>Title:</label>
      <p>{data['title']}</p>
      <label>User:</label>
      <p>{data['userPost']}</p>
      <label>Description:</label>
      <p>{data['description']}</p>
      {clubPost(data['clubPost'])}
      <img src={data['image']} alt="Image" />
    </div>
    <br />
    </>
  );
}

function PostsSpecific() {
  let { id } = useParams();
  console.log(id);
  const [data, setPageData] = useState(null);

  useEffect(() => {
    fetch(`/api/posts/${encodeURIComponent(id)}`)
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
      {Setup(data, id)}
    </FullPage>
  );
}

export default PostsSpecific;