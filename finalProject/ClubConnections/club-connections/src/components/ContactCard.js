import React from 'react';
function ContactCard (ProfilePic, Name, Email, Phone, MeetingInfo, Posts, Announcements){
    // can be used in the Individual Clubs page for each club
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
                                    <h3>Phone Number:</h3><p>{Phone}</p>
                                    <h3>Email:</h3><p>{Email}</p>
                                    <h3>Meeting Times:</h3><p>{MeetingInfo}</p>
                                </div>
                                <div className='posts-block'>
                                    {Posts}
                                </div>
                                <div className='announcements-block'>
                                    {Announcements}
                                </div>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default ContactCard;
