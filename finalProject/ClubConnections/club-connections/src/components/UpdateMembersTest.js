import React, { useState, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import $ from 'jquery';

function UpdateMembers({ cid }) {
  const [adders, setAdders] = useState([]);
  const [detractors, setDetractors] = useState([]); 
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch(`/db/api/clubs/cid/${cid}`)
      .then(response => response.json())
      .then(data => setMembers(data.members))
      .then(console.log("Members" + members))
      .catch(error => console.error('Error fetching members:', error));
  }, [cid]);

  const handleAdderChange = (index, newValue) => {
    setAdders(adders.map((adder, idx) => idx === index ? newValue : adder));
  };

  const handleAddAdder = () => {
    setAdders([...adders, '']);
  };

  const handleRemoveAdder = index => {
    setAdders(adders.filter((_, idx) => idx !== index));
  };

  const handleDetractorChange = (index, newValue) => {
    setDetractors(detractors.map((detractor, idx) => idx === index ? newValue : detractor));
  };

  const handleAddDetractor = () => {
    setDetractors([...detractors, '']);
  };


  const handleRemoveDetractor = index => {
    setDetractors(detractors.filter((_, idx) => idx !== index));
  };

  const updatePeeps = () => {
    const datum = { add: adders, remove: detractors };
    console.log(datum);
    $.ajax({
      type: 'PUT',
      url: `../db/api/clubs/updatemembers/${cid}`,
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
        let message = 'Error ' + jqXHR.status + ': ' + jqXHR.responseJSON.error;
        if (jqXHR.responseJSON.badPeople)
        message += 'The following people are invalid: ' + jqXHR.responseJSON.badPeople;
        alert(message);
      }
    });
  };

  return (
    <div className="flex flex-col space-y-4 bg-gray-300">
      <div className="text-lg font-semibold">Update Members</div>
      <div>
        <h3>Members to Add</h3>
        {adders.map((club, index) => (
          <div key={index}>
            <input
              type="text"
              value={club}
              onChange={(e) => handleAdderChange(index, e.target.value)}
              className="p-2 border dark:text-black rounded"
              placeholder="Enter new member sid"
            />
            <button onClick={() => handleRemoveAdder(index)} className="px-2 py-1 bg-red-500 text-white rounded">Remove</button>
          </div>
        ))}
        <button onClick={handleAddAdder} className="px-2 py-1 bg-green-500 text-white rounded">Add Slot</button>
      </div>

      <div>
        <h3>Members to Remove</h3>
        {detractors.map((person, index) => (
          <select onChange={(e) => handleDetractorChange(index, e.target.value)} className="p-2 border dark:text-black rounded">
          {members.map((person, index) => (
            <option key={index} value={person.sid}>{person.sid}</option>
          ))}
        </select>
        ))}
        <button onClick={handleAddDetractor} className="px-2 py-1 bg-green-500 text-white rounded">Add Slot</button>
      </div>

      {/* Buttons for actions */}
      <div className="w-screen max-w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto">
        <button onClick={updatePeeps} className="px-4 py-2 bg-blue-500 text-white rounded">Update Members</button>
      </div>
    </div>
  );
}

export default UpdateMembers;
