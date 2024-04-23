import React, { useState, useEffect } from "react";
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { BiCalendarEvent } from "react-icons/bi"; // Just an example icon
import moment from 'moment';
import $ from 'jquery';

const DisplayAnnouncements = ( {userClubsSet} ) => {
  const [eventsList, setEventsList] = useState([]);
  const [displayEventsList, setDisplayEventsList] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const formatDate = (date) => {
    return moment(date).format('LT on dddd, M/D/YYYY');
  }

  useEffect(() => {
    const getEvents = () => {
      $.ajax({
        type: 'GET',
        url: '../db/api/announcements',
        dataType: "json",
        success: function (response) {
          const announcementIds = response.id;
          if (Array.isArray(announcementIds)) {
            fetchAnnouncementsDetails(announcementIds);
          }
        },
        error: function (jqXHR) {
          const message = `Error ${jqXHR.status}: ${jqXHR.responseJSON.error}`;
          console.error(message);
          alert(message);
        }
      });
    };

    const fetchAnnouncementsDetails = (announcementIds) => {
      Promise.all(announcementIds.map(id =>
        $.ajax({
          type: 'GET',
          url: `../db/api/announcements/${id}`,
          dataType: 'json'
        }).then(response => {
          // Assuming 'response' has the necessary data and is structured as needed.
          const { title, description, date } = response.document;
          return {
            id,
            title,
            description,
            date: new Date(date)
          };
        }).catch(error => {
          console.error(`Error fetching details for announcement ${id}:`, error);
          return null; // Skip this event if there's an error
        })
      )).then(events => {
        // Filter out null values in case of any errors
        events.sort((a, b) => b.date - a.date);
        setEventsList(events.filter(event => event));
        if (userClubsSet) {
          setDisplayEventsList(events.filter(event => event.clubs.has(userClubsSet)));
        } else {
          setDisplayEventsList(events); // If userClubsSet is null, show all posts
        }
      });
    };

    getEvents();
  }, [userClubsSet]);

  return (
    <div>
      <VerticalTimeline>
        {displayEventsList.map(event => (
          <VerticalTimelineElement
            key={event.id}
            date={formatDate(event.date)}
            iconStyle={{ background: 'rgb(233, 30, 99)', color: '#fff' }}
            icon={<BiCalendarEvent />}
            onTimelineElementClick={() => handleEventClick(event)}
          >
            <h3 className="vertical-timeline-element-title">{event.title}</h3>
            <h4 className="vertical-timeline-element-subtitle">{event.description}</h4>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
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
        url: `../db/api/people/sid/${sid}`,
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
        url: `../db/api/clubs/cid/${cid}`,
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
  return (
    <div className="modal">
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p>Makers of the Announcement</p>
      <ul>
        {peeps.map(name => (
          <li>{name}</li>  // Display each name in a list item
        ))}
      </ul>
      <p>Hosts of the Announcement</p>
      <ul>
        {orgs.map(name => (
          <li>{name}</li>
        ))}
      </ul>
      <p>{event.tags}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default DisplayAnnouncements;
