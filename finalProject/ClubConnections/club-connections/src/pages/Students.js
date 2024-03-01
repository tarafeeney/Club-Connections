import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';

function Clubs({ data }) {
  if (data.length !== 0) {
    const items = data.map((item, index) => (
      <p key={index}>{item}</p>
    ));

    return (
      <>
        <label>Club(s):</label>
        {items}
      </>
    );
  } else {
    return null;
  }
}

function Posts({ data }) {
  if (data.length !== 0) {
    const items = data.map((item, index) => (
      <>
      <a key={index} href={`${window.location.protocol}//${window.location.host}/posts/${item}`}>{item}, </a>
      </>
    ));

    return (
      <>
        <label>Post(s): </label>
        {items}
        <br></br>
      </>
    );
  } else {
    return null;
  }
}

function Announcements({ data }) {
  if (data.length !== 0) {
    const items = data.map((item, index) => (
      <>
      <a key={index} href={`${window.location.protocol}//${window.location.host}/announcements/${item}`}>{item}, </a>
      </>
    ));

    return (
      <>
        <label>Announcement(s): </label>
        {items}
        <br></br>
      </>
    );
  } else {
    return null;
  }
}

function Setup(data) {
  console.log('Data:', data);

  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  return Object.keys(data).map((key, index) => {
    console.log('Key:', key);
    console.log('Data for key:', data[key]);

    return (
      <div key={index}>
        <div id={`student${index}`}>
          {/* Adjust the structure based on the actual structure of your data */}
          <label>User Name:</label>
          <p>{key}</p>
          <label>First Name:</label>
          <p>{`${data[key]['firstName']}`}</p>
          <label>Last Name:</label>
          <p>{`${data[key]['lastName']}`}</p>
          <label>Email:</label>
          <p>{`${data[key]['email']}`}</p>
          <Clubs data={data[key]['clubs']} />
          <Posts data={data[key]['posts']} />
          <Announcements data={data[key]['announcements']} />
        </div>
        <br />
      </div>
    );
  });
}



function Students() {
  const [data, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/students')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Successfully got Data!');
        console.log(data);
        setPageData(data);
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
      });
  }, []);

  return (
    <FullPage>
      {Setup(data)}
    </FullPage>
  );
}

export default Students;
