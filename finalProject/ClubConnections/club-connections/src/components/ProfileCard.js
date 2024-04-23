import React, { useState, useEffect } from 'react'; // Make sure to import useState and useEffect
import ProfilePic from '../pages/images/people.png';


const ProfileCard = () => {
  const [sid, setSid] = useState(null);
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    clubs: [],
  });

  // Now use useEffect inside the component
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const tokenData = JSON.parse(atob(token.split('.')[1]));
      setSid(tokenData.sid); // Now sid is part of the component's state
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
          const profileData = data.document;
          setProfile({
            firstName: profileData.firstName || '',
            lastName: profileData.lastName || '',
            clubs: profileData.clubs || [],
          });
        })
        .catch(error => console.error('Error fetching profile:', error));
    }
  }, [sid]);
  return (
    <div className="flex items-center justify-center">
      <div className="max-w-xs">
        <div className="bg-white shadow-xl rounded-lg py-3">
          <div className="photo-wrapper p-2">
            <img className="w-32 h-32 rounded-full mx-auto" src={ProfilePic} alt="John Doe" />
          </div>
          <div className="p-2">
            <h3 className="text-center text-xl text-gray-900 font-medium leading-8">{profile.firstName} {profile.lastName}</h3>
            <div className="text-center text-gray-400 text-xs font-semibold">
            </div>
            <table className="text-xs my-3">
              <tbody>
                <tr>
                  <td className="px-2 py-2 text-gray-500 font-semibold">Email</td>
                  <td className="px-2 py-2">{sid}@rpi.edu</td> 
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
