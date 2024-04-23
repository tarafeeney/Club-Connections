import React, { useState, useEffect } from 'react';
import FullPage from '../components/FullPage';
import ProfileCard from '../components/ProfileCard';
import './Profile.css';



function Profile() {
  const [sid, setSid] = useState(null);
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    clubs: [],
  });

  const [formValues, setFormValues] = useState({
    firstName: '',
    lastName: '',
    clubs: [],
  });
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const tokenData = JSON.parse(atob(token.split('.')[1]));
      setSid(tokenData.sid); // Set the sid in state
    }
  }, []);
  
  useEffect(() => {
    if (sid) {
      fetch(`/db/api/people/sid/${sid}`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
          const profileData = data.document; // Make sure the response has this structure
          setProfile({
            firstName: profileData.firstName || '',
            lastName: profileData.lastName || '',
            clubs: profileData.clubs || [],
          });
        })
        .catch(error => console.error('Error fetching profile:', error));
    }
  }, [sid]);



  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formValues.firstName.trim() || !formValues.lastName.trim()) {
      alert('First name and last name cannot be empty.');
      return;
    }
    fetch(`db/api/people/sid/${sid}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formValues),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      console.log('Profile updated successfully!');
      // Update the profile state with new values after successful PUT request
      setProfile(formValues);

      setFormValues(prevValues => ({
        ...prevValues,
        firstName: '',
        lastName: ''
      }));
    })
    .catch(error => console.error('Error updating profile:', error));
  };


  //Club part
  const [clubInput, setClubInput] = useState('');

  const handleUpdateClubs = (updatedClubs) => {
    fetch(`/db/api/people/sid/${sid}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...formValues, clubs: updatedClubs }),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      console.log('Clubs updated successfully!');
      setProfile(prev => ({ ...prev, clubs: updatedClubs }));
    })
    .catch(error => console.error('Error updating clubs:', error));
  };
  
  const handleAddClub = () => {
    if (!clubInput) {
      alert('Club name cannot be empty.');
      return;
    }
    if (formValues.clubs.includes(clubInput)) {
      alert('This club has already been added.');
      return;
    }
    const updatedClubs = [...formValues.clubs, clubInput];
    setFormValues(prev => ({ ...prev, clubs: updatedClubs }));
    handleUpdateClubs(updatedClubs); // Update the clubs in the backend
    setClubInput('');
  };
  
  const handleDeleteClub = () => {
    if (!clubInput) {
      alert('Club name cannot be empty.');
      return;
    }
    if (!formValues.clubs.includes(clubInput)) {
      alert('This club is not in your list.');
      return;
    }
    const updatedClubs = formValues.clubs.filter((club) => club !== clubInput);
    setFormValues(prev => ({ ...prev, clubs: updatedClubs }));
    handleUpdateClubs(updatedClubs); // Update the clubs in the backend
    setClubInput('');
  };
  


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues(prevValues => ({
      ...prevValues,
      [name]: value,
    }));
  };

  return (
    <FullPage>
      
      <div className='profileForProfile'>
        <div className='top-section'>
        <ProfileCard className="profile-card"/>
        <div className='profile-info'>
          <h1>Welcome to Club Connections, {profile.firstName}!</h1>
          <br></br>
          <div><strong>First Name:</strong> {profile.firstName}</div>
          <div><strong>Last Name:</strong> {profile.lastName}</div>
          <div>
            <strong>Clubs:</strong>
            {profile.clubs.length > 0 ? profile.clubs.join(', ') : 'Not a member of any clubs yet'}
          </div>
        </div>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            value={formValues.firstName}
            onChange={handleChange}
            placeholder="First Name"
          />
          <input
            type="text"
            name="lastName"
            value={formValues.lastName}
            onChange={handleChange}
            placeholder="Last Name"
          />
          <input
            type="text"
            value={clubInput}
            onChange={(e) => setClubInput(e.target.value)}
            placeholder="Enter club name"
          />
          <button type="button" onClick={handleAddClub}>Add Club</button> <br></br>
          <button type="button" onClick={handleDeleteClub}>Delete Club</button> <br></br>
          <button type="submit">Update Profile</button>
        </form>
      </div>
    </FullPage>

  );
}

export default Profile;
