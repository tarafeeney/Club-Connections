import React, { useState, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import $ from 'jquery';

function MakeAnnouncements( {userClubSet} ) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [clubs, setClubs] = useState([]);
  const [people, setPeople] = useState([]); 
  const handleClubChange = (index, newValue) => {
    setClubs(clubs.map((club, idx) => idx === index ? newValue : club));
  };

  useEffect(() => {
    if (userClubSet && userClubSet.size > 0) {
        const initialClubs = Array.from(userClubSet);
        setClubs(initialClubs);
    }
}, [userClubSet]);


  const handleAddClub = () => {
    setClubs([...clubs, '']);
  };

  const handleRemoveClub = index => {
    setClubs(clubs.filter((_, idx) => idx !== index));
  };

  const handlePersonChange = (index, newValue) => {
    setPeople(people.map((person, idx) => idx === index ? newValue : person));
  };

  const handleAddPerson = () => {
    setPeople([...people, '']);
  };

  const handleRemovePerson = index => {
    setPeople(people.filter((_, idx) => idx !== index));
  };

  // POST request to add a new article
  const postArticle = () => {
    const datum = { date: new Date(), title, description, tags, people, clubs };
    console.log(datum);
    $.ajax({
      type: 'POST',
      url: '../db/api/announcements',
      dataType: "json",
      contentType: "application/json",
      data: JSON.stringify(datum),
      success: function (response) {
        const message = response.message + ' ID: ' + response.id + '\nThe page will now reload to see updates';
        alert(message);
        localStorage.setItem('recentMessage', message);
        window.location.reload();
      },
      error: function (jqXHR) {
        const message = 'Error ' + jqXHR.status + ': ' + jqXHR.responseJSON.error;
        alert(message);
      }
    });
  };

  return (
    <div style = {{ margin: '10px', padding: '10px', borderRadius: '20px' }} className="flex flex-col space-y-4 bg-gray-300">
      <div className="text-lg font-semibold">Post an Announcement</div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Title"
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Description"
      />
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Tags"
      />
      <div>
        {clubs.map((club, index) => (
          <div key={index}>
            <input
              type="text"
              value={club}
              onChange={(e) => handleClubChange(index, e.target.value)}
              className="p-2 border dark:text-black rounded"
              placeholder="Enter club name"
            />      
          <button onClick={() => handleRemoveClub(index)}
          className="px-2 py-1 bg-red-500 text-white rounded ml-2" // Adding ml-2 for left margin
          >Remove</button>

          </div>
        ))}
        <button onClick={handleAddClub} className="px-2 py-1 bg-green-500 text-white rounded">Add Club</button>
      </div>

      <div>
        {people.map((person, index) => (
          <div key={index}>
            <input
              type="text"
              value={person}
              onChange={(e) => handlePersonChange(index, e.target.value)}
              className="p-2 border dark:text-black rounded"
              placeholder="Enter person's name"
            />
            <button onClick={() => handleRemovePerson(index)} className="px-2 py-1 bg-red-500 text-white rounded">Remove</button>
          </div>
        ))}
        <button onClick={handleAddPerson} className="px-2 py-1 bg-green-500 text-white rounded">Add Person</button>
      </div>




      {/* Buttons for actions */}
      <div className="w-screen max-w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto">
        <button onClick={postArticle} className="px-4 py-2 bg-blue-500 text-white rounded">Post new announcement</button>
      </div>
    </div>
  );
}

export default MakeAnnouncements;