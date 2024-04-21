import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import $ from 'jquery';

const localizer = momentLocalizer(moment);

const Example = () => {
  const [eventsList, setEventsList] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  useEffect(() => {
    const getEvents = () => {
      $.ajax({
        type: 'GET',
        url: './db/api/posts',
        dataType: "json",
        success: function (response) {
          const postIds = response.id; 
          if (Array.isArray(postIds)) {
            fetchPostsDetails(postIds);
          }
        },
        error: function (jqXHR) {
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
          // Assuming 'response' has the necessary data and is structured as needed.
          const { title, description, startDate, endDate } = response.document;
          return {
            id, // This could be optional, if you need an id for the event
            title,
            description,
            start: new Date(startDate),
            end: new Date(endDate),
          };
        }).catch(error => {
          console.error(`Error fetching details for post ${id}:`, error);
          return null; // Skip this event if there's an error
        })
      )).then(events => {
        // Filter out null values in case of any errors
        setEventsList(events.filter(event => event));
      });
    };

    getEvents();
  }, []);

  return (
    <div>
      <Calendar
        localizer={localizer}
        events={eventsList}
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
  return (
    <div className="modal">
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      {/* ... additional event details ... */}
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default Example;
