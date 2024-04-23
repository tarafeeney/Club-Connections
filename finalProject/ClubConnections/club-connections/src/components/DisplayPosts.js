import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import $ from 'jquery';

const localizer = momentLocalizer(moment);

const DisplayPost = ({ userClubsSet }) => {
  const [eventsList, setEventsList] = useState([]);
  const [displayEventsList, setDisplayEventsList] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    console.log("Event selected:", event);
  };

  useEffect(() => {
    const getEvents = () => {
      $.ajax({
        type: 'GET',
        url: './db/api/posts',
        dataType: "json",
        success: function(response) {
          console.log("Fetch response:", response);
          const postIds = response.id;
          if (Array.isArray(postIds)) {
            fetchPostsDetails(postIds);
          }
        },
        error: function(jqXHR) {
          const message = `Error ${jqXHR.status}: ${jqXHR.responseJSON.error}`;
          console.error(message);
          alert(message);
        }
      });
    };

    const fetchPostsDetails = (postIds) => {
      Promise.all(postIds.map(id =>
        $.ajax({
          type: 'GET',
          url: `./db/api/posts/${id}`,
          dataType: 'json'
        }).then(response => {
          console.log("Post details:", response);
          const { title, description, image, people, clubs, tags, startDate, endDate } = response.document;
          return {
            id,
            title,
            description,
            image,
            people,
            clubs,
            tags,
            start: new Date(startDate),
            end: new Date(endDate),
          };
        }).catch(error => {
          console.error(`Error fetching details for post ${id}:`, error);
          return null; // Skip this event if there's an error
        })
      )).then(events => {
        console.log("Filtered events:", events);
        setEventsList(events.filter(event => event));
        if (userClubsSet && userClubsSet.size > 0 && userClubsSet[0]) {
          console.log("true: ", userClubsSet)
          setDisplayEventsList(events.filter(event => event.clubs.has(userClubsSet)));
        } else {
          console.log(false)
          setDisplayEventsList(events); // If userClubsSet is null or empty, show all posts
        }
        console.log(displayEventsList)
      });
    };

    getEvents();
  }, [userClubsSet]); // Ensure userClubsSet is passed as a dependency

  return (
    <div>
      <Calendar
        localizer={localizer}
        events={displayEventsList}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        onSelectEvent={handleEventClick}
      />
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
};


const EventModal = ({ event, onClose }) => {
  const [peeps, setPeeps] = useState([]);
  const [orgs, setOrgs] = useState([]);

  useEffect(() => {
    Promise.all(event.people.map(sid =>
      $.ajax({
        type: 'GET',
        url: `./db/api/people/sid/${sid}`,
        dataType: 'json'
      }).then(response => {
        // Assuming 'response' has the necessary data and is structured as needed.
        const { firstName, lastName } = response.document;
        return `${firstName} ${lastName}`; // Return full name as a string directly.
      }).catch(error => {
        console.error(`Error fetching details for post ${sid}:`, error);
        return null; // Skip this event if there's an error
      })
    )).then(results => {
      // Filter out null values in case of any errors
      setPeeps(results.filter(name => name !== null)); // Directly set the state filtering out null values
    });
  }, [event.people]);
  useEffect(() => {
    Promise.all(event.clubs.map(cid =>
      $.ajax({
        type: 'GET',
        url: `./db/api/clubs/cid/${cid}`,
        dataType: 'json'
      }).then(response => {
        // Assuming 'response' has the necessary data and is structured as needed.
        const { name } = response.document;
        return name; // Return full name as a string directly.
      }).catch(error => {
        console.error(`Error fetching details for post ${cid}:`, error);
        return null; // Skip this event if there's an error
      })
    )).then(results => {
      // Filter out null values in case of any errors
      setOrgs(results.filter(name => name !== null)); // Directly set the state filtering out null values
    });
  }, [event.clubs]);
  console.log(event.image)
  return (
    <div className="modal">
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p>Makers of the Post</p>
      <ul>
        {peeps.map(name => (
          <li>{name}</li>  // Display each name in a list item
        ))}
      </ul>
      <p>Hosts of the Posts</p>
      <ul>
        {orgs.map(name => (
          <li>{name}</li>
        ))}
      </ul>
      <p>{event.tags}</p>
      <img src={event.image} alt="Event depiction" />

      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default DisplayPost;
