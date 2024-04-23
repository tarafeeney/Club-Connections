import React, { useState, useEffect } from "react";
import FullPage from '../components/FullPage';

function Admin() {
  const [clubs, setClubs] = useState([]);
  const [newClub, setNewClub] = useState({
    name: '',
    cid: '',
    logo: '',
    bio: ''
  });
  const [selectedClubId, setSelectedClubId] = useState(null);
  const [clubInfoMap, setClubInfoMap] = useState({});

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      const response = await fetch('/db/api/clubs/');
      const data = await response.json();
      setClubs(data.id);
      await Promise.all(data.id.map(async (clubId) => {
        const clubResponse = await fetch(`/db/api/clubs/${clubId}`);
        const clubData = await clubResponse.json();
        setClubInfoMap(prevMap => ({ ...prevMap, [clubId]: clubData.document }));
      }));
    } catch (error) {
      console.error('Error fetching clubs:', error);
    }
  };

  const deleteClub = async () => {
    if (selectedClubId) {
      try {
        await fetch(`/db/api/clubs/${selectedClubId}`, {
          method: 'DELETE'
        });
        // Update clubs state after successful deletion
        setClubs(clubs.filter(club => club !== selectedClubId));
        setSelectedClubId(null); // Reset selected club after deletion
      } catch (error) {
        console.error(`Error deleting club ${selectedClubId}:`, error);
      }
    }
  };  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClub({
      ...newClub,
      [name]: value
    });
  };

  const addClub = async () => {
    try {
      await fetch('/db/api/clubs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newClub)
      });
      // Clear form fields after successful addition
      setNewClub({
        name: '',
        cid: '',
        logo: '',
        bio: ''
      });
      // Fetch updated list of clubs
      fetchClubs();
    } catch (error) {
      console.error('Error adding club:', error);
    }
  };

  const handleClubChange = async (clubId) => {
    setSelectedClubId(clubId);
  };

  return (
    <FullPage>
      <div className="flex flex-col space-y-4">
        {/* Delete section */}
        <div className="border p-4 rounded">
          <h2 className="text-lg font-semibold">Delete Club</h2>
          <div className="flex flex-col space-y-2">
            <label>Select a club to delete:</label>
            <select onChange={(e) => handleClubChange(e.target.value)}>
              <option value="">Select a club</option>
              {clubs.map(clubId => (
                <option key={clubId} value={clubId}>{clubInfoMap[clubId] ? clubInfoMap[clubId].name : `Club ${clubId}`}</option>
              ))}
            </select>
            <button onClick={deleteClub} disabled={!selectedClubId} className="bg-red-500 text-white py-2 px-4 rounded">Delete Club</button>
          </div>
        </div>

        {/* Create section */}
        <div className="border p-4 rounded">
          <h2 className="text-lg font-semibold">Create New Club</h2>
          <div className="flex flex-col space-y-2">
            <label>Club Name:</label>
            <input type="text" name="name" value={newClub.name} onChange={handleInputChange} />
            <label>Club CID:</label>
            <input type="text" name="cid" value={newClub.cid} onChange={handleInputChange} />
            <label>Link to Picture:</label>
            <input type="text" name="logo" value={newClub.logo} onChange={handleInputChange} />
            <label>Bio:</label>
            <input type="text" name="bio" value={newClub.bio} onChange={handleInputChange} />
            <button onClick={addClub} className="bg-blue-500 text-white py-2 px-4 rounded">Add Club</button>
          </div>
        </div>
      </div>
    </FullPage>
  );
}

export default Admin;
