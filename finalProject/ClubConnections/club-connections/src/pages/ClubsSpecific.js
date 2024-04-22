// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import FullPage from '../components/FullPage';

// function Officers({ data }) {
//   if (data.length !== 0) {
//     const items = data.map((item, index) => (
//       <p key={index}>{item}</p>
//     ));

//     return (
//       <>
//         <label>Officer(s):</label>
//         {items}
//       </>
//     );
//   } else {
//     return null;
//   }
// }

// function Members({ data }) {
//   if (data.length !== 0) {
//     const items = data.map((item, index) => (
//       <p key={index}>{item}</p>
//     ));

//     return (
//       <>
//         <label>Member(s):</label>
//         {items}
//       </>
//     );
//   } else {
//     return null;
//   }
// }

// function Posts({ data }) {
//   if (data.length !== 0) {
//     const items = data.map((item, index) => (
//       <>
//       <a key={index} href={`${window.location.protocol}//${window.location.host}/posts/${item}`}>{item}, </a>
//       </>
//     ));

//     return (
//       <>
//         <label>Post(s): </label>
//         {items}
//         <br></br>
//       </>
//     );
//   } else {
//     return null;
//   }
// }

// function Announcements({ data }) {
//   if (data.length !== 0) {
//     const items = data.map((item, index) => (
//       <>
//       <a key={index} href={`${window.location.protocol}//${window.location.host}/announcements/${item}`}>{item}, </a>
//       </>
//     ));

//     return (
//       <>
//         <label>Announcement(s): </label>
//         {items}
//         <br></br>
//       </>
//     );
//   } else {
//     return null;
//   }
// }

// function Setup(data, id) {
//   console.log('Data:', data);

//   if (!data || Object.keys(data).length === 0) {
//     return null;
//   }


//   return (
//     <>
//     <div id={`club${id}`}>
//       {/* Adjust the structure based on the actual structure of your data */}
//       <img src={data['logo']} alt="Club Logo" />
//       <label>Name:</label>
//       <p>{id}</p>
//       <Officers data={data['officers']} />
//       <Members data={data['members']} />
//       <Posts data={data['posts']} />
//       <Announcements data={data['announcements']} />
//     </div>
//     <br />
//     </>
//   );
// }



// function ClubsSpecific() {
//   let { id } = useParams();
//   console.log(id);
//   const [data, setPageData] = useState(null);

//   useEffect(() => {
//     fetch(`/api/clubs/${encodeURIComponent(id)}`)
//       .then(response => {
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         return response.json();
//       })
//       .then(data => {
//         console.log('Successfully got Data!');
//         console.log(data);
//         setPageData(data);
//       })
//       .catch(error => {
//         console.error('Error fetching page data:', error);
//         return (
//           <>
//           <h1>404 Error! Please put in a proper club!</h1>
//           </>
//         );
//       });
//   }, []);

//   return (
//     <FullPage>
//       {Setup(data, id)}
//     </FullPage>
//   );
// }

// export default ClubsSpecific;

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import ClubCard from '../components/ClubCard';

function ClubsSpecific() {
  let { id } = useParams();
  console.log(id);
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetch(`/api/clubs/${encodeURIComponent(id)}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Successfully got Data!');
        console.log(data);
        setClubs([data]); // Wrap single club data in an array
      })
      .catch(error => {
        console.error('Error fetching page data:', error);
        setClubs([]); // Set empty array to trigger rendering of 404 message
      });
  }, []);

  return (
    <FullPage>
      {clubs.length > 0 ? (
        clubs.map((club, index) => (
          <ClubCard
            key={index}
            logo={club.logo}
            name={id}
            officers={club.officers}
            members={club.members}
            posts={club.posts}
            announcements={club.announcements}
          />
        ))
      ) : (
        <h1>404 Error! Please put in a proper club!</h1>
      )}
    </FullPage>
  );
}

export default ClubsSpecific;
