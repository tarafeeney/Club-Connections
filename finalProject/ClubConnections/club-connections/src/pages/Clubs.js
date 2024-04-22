import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FullPage from '../components/FullPage';
import ClubCard from '../components/ClubCard'; // Import your ClubCard component

function Setup(data) {
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  return (
    <div className="club-cards-container">
      {Object.keys(data).map((key, index) => (
        <ClubCard
          key={index}
          name={key}
          logo={data[key]['logo']}
          officers={data[key]['officers']}
          members={data[key]['members']}
          posts={data[key]['posts']}
          announcements={data[key]['announcements']}
        />
      ))}
    </div>
  );
}

function Clubs() {
  const [data, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/clubs')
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

export default Clubs;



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

// function Setup(data) {
//   console.log('Data:', data);

//   if (!data || Object.keys(data).length === 0) {
//     return null;
//   }

//   return Object.keys(data).map((key, index) => {
//     console.log('Key:', key);
//     console.log('Data for key:', data[key]);

//     return (
//       <div key={index}>
//         <div id={`club${index}`}>
//           {/* Adjust the structure based on the actual structure of your data */}
//           <img src={data[key]['logo']} alt="Club Logo" />
//           <label>Name:</label>
//           <p>{key}</p>
//           <Officers data={data[key]['officers']} />
//           <Members data={data[key]['members']} />
//           <Posts data={data[key]['posts']} />
//           <Announcements data={data[key]['announcements']} />
//         </div>
//         <br />
//       </div>
//     );
//   });
// }



// function Clubs() {
//   const [data, setPageData] = useState(null);

//   useEffect(() => {
//     fetch('/api/clubs')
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
//       });
//   }, []);

//   return (
//     <FullPage>
//       {Setup(data)}
//     </FullPage>
//   );
// }

// export default Clubs;
