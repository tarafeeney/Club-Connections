import React, { useState, useEffect } from "react";
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { BiCalendarEvent } from "react-icons/bi";
import moment from 'moment';
import $ from 'jquery';

const DisplayAnnouncements = ({ cid }) => {
  const [eventsList, setEventsList] = useState([]);
  const [displayEventsList, setDisplayEventsList] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const formatDate = (date) => {
    return moment(date).format('LT on dddd, M/D/YYYY');
  };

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
          const { title, description, date, clubs } = response.document;
          return {
            id,
            title,
            description,
            date: new Date(date),
            clubs
          };
        }).catch(error => {
          console.error(`Error fetching details for announcement ${id}:`, error);
          return null; // Skip this event if there's an error
        })
      )).then(events => {
        events.sort((a, b) => b.date - a.date);
        setEventsList(events);
        if(cid) {
          setDisplayEventsList(events.filter(event => event.clubs && event.clubs.includes(cid))); // Filter based on cid
        } else {
          setDisplayEventsList(events)
        }
      });
    };

    getEvents();
  }, [cid]); // Reacts to changes in cid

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
  // The modal's content, similar structure can be kept or adjusted as necessary
  return (
    <div className="modal">
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default DisplayAnnouncements;
