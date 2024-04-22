import React from 'react';
function ContactCard (cid){
    
    return (
        <div className="contact-card">
            <div className="text-center text-xs font-semibold">
                <h3>Phone Number:</h3>
                {/* <p>{Phone}</p> */}
                <h3>Email:</h3>
                {/* <p>{Email}</p> */}
                <h3>Meeting Times:</h3>
                {/* <p>{MeetingInfo}</p> */}
            </div>
        </div>
    );
}
export default ContactCard;
