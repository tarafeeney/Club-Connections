import React, { useState, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import $ from 'jquery';
import DatePickerRange from "./DatePickerRange";
import { initialize } from "passport";

// Parent component or another component where you want to use DatePicker1
function MakePost( {cid, sid} ) {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(Date.now() + 30 * 60 * 1000));
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [tags, setTags] = useState('');
  const [clubs, setClubs] = useState([]);
  const [people, setPeople] = useState([]); 

  const handleDateChange = (start, end) => {
    setStartDate(start);
    setEndDate(end);
  };

  useEffect(() => {
    if (cid) {
      setClubs([...clubs, cid]);
    }
    if (sid) {
      setPeople([...people, sid]);
    }
  }, [cid, sid]);


  const handleClubChange = (index, newValue) => {
    setClubs(clubs.map((club, idx) => idx === index ? newValue : club));
  };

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
    const datum = { startDate, endDate, title, description, image, tags, people, clubs };
    console.log(datum);
    $.ajax({
      type: 'POST',
      url: './db/api/posts',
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
    <div className="flex flex-col space-y-4 bg-gray-300">
      <div className="text-lg font-semibold">Post a Post</div>
      <DatePickerRange className="bg-gray-100" onChange={handleDateChange}
        startDate = {startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
      />
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Title of post"
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Description of post"
      />
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Link to image for post"
      />
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Assign tags for post"
      />
      <div>
        <h3>Clubs</h3>
        {clubs.map((club, index) => (
          <div key={index}>
            <input
              type="text"
              value={club}
              onChange={(e) => handleClubChange(index, e.target.value)}
              className="p-2 border dark:text-black rounded"
              placeholder="Enter club name"
            />
            <button onClick={() => handleRemoveClub(index)} className="px-2 py-1 bg-red-500 text-white rounded">Remove</button>
          </div>
        ))}
        <button onClick={handleAddClub} className="px-2 py-1 bg-green-500 text-white rounded">Add Club</button>
      </div>

      <div>
        <h3>People</h3>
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
        <button onClick={postArticle} className="px-4 py-2 bg-blue-500 text-white rounded">Post new post</button>
      </div>
    </div>
  );
}

export default MakePost;
