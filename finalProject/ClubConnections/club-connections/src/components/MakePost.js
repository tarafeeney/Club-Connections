import React, { forwardRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BiCalendar } from "react-icons/bi";
import $ from 'jquery';

// Custom input field to be used with the DatePicker
const CustomInputField = forwardRef(
  ({ value, onClick, disabled, label }, ref) => (
    <button className="w-full p-2 border border-gray-300 bg-white rounded-lg text-left" onClick={onClick} ref={ref} disabled={disabled}>
      <div className="flex justify-between items-center">
        <span>{value || label}</span>
        <BiCalendar />
      </div>
    </button>
  )
);

function DatePicker1({ onChange, initialDate }) {
  const [startDate, setStartDate] = useState(initialDate || new Date());

  const handleChange = (date) => {
    setStartDate(date);
    if (onChange) {
      onChange(date);
    }
  };

  return (
    <DatePicker
      selected={startDate}
      onChange={handleChange}
      customInput={<CustomInputField label="Select Date" />}
      showTimeSelect
      dateFormat="MMMM d, yyyy h:mm aa"
    />
  );
}

// Parent component or another component where you want to use DatePicker1
function MakePost() {
  const [currentDate, setCurrentDate] = useState("No date selected");
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [tags, setTags] = useState('');
  const [clubs, setClubs] = useState([]);
  const [people, setPeople] = useState([]); 

  const handleDateChange = (date) => {
    setCurrentDate(date.toString());
  };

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
    const datum = { date: currentDate, title, description, image, tags, people, clubs };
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
      <p>{currentDate}</p>
      <DatePicker1 onChange={handleDateChange} />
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
