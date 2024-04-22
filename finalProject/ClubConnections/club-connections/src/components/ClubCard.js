import React from 'react';
import ProfilePic from '../pages/images/people.png'
function ClubCard (ProfilePic, Name, Officers, Members, Posts, Announcements){
    // can be used in the Clubs page for each club
    return (
        <div className="flex items-center h-screen w-full justify-center">
            <div className="max-w-xs">
                <div className="bg-white shadow-xl rounded-lg py-3">
                    <div className="photo-wrapper p-2">
                        <img className="w-32 h-32 rounded-full mx-auto" src={ProfilePic} alt={Name} />
                    </div>
                    <div className="p-2">
                        <h3 className="text-center text-xl text-gray-900 font-medium leading-8">{Name}</h3>
                        <table className="text-xs my-3">
                            <tbody>
                                <div className="text-center text-gray-400 text-xs font-semibold">
                                    <h3>Officers:</h3><p>{Officers}</p>
                                    <h3>Members:</h3><p>{Members}</p>
                                    <h3>Posts:</h3><p>{Posts}</p>
                                    <h3>Announcements:</h3><p>{Announcements}</p>
                                </div>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default ClubCard;
