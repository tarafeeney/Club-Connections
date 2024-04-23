import React, { useState, useEffect } from 'react';

function DisplayClubAnnouncements(cid) {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        console.log("got the cid: ", cid);
        const response = await fetch(`/db/api/clubs/announcements/${cid.cid}`);
        console.log("the response: ",response);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log("the data: ", data);
        setAnnouncements(data);
      } catch (error) {
        console.error('Error fetching announcements:', error);
      }
    };

    fetchAnnouncements();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <div className="flex flex-wrap">
      {announcements.map(announcement => (
        <div key={announcement._id} id='display-club-announcement' className="rounded-md shadow-md p-4 m-2" style={{ flexGrow: 1 }}>
          <h3 className="text-lg font-semibold mb-2">{announcement.title}</h3>
          <p className="mb-2" id='display-announcement-desc'>{announcement.description}</p>
          <p className="mb-2">Date: {formatDate(announcement.date)}</p>
          <div className="flex flex-wrap">
            {announcement.tags.split(',').map(tag => (
              <span key={tag.trim()} id='display-tags' className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-gray-700 mr-2 mb-2">{tag.trim()}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DisplayClubAnnouncements;
