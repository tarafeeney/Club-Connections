import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';
import $ from 'jquery';

const localizer = momentLocalizer(moment);

const DisplayPost = ({ cid, sid }) => {
  const [eventsList, setEventsList] = useState([]);
  const [displayEventsList, setDisplayEventsList] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterEvents, setFilterEvents] = useState(false);
  const [userClubs, setUserClubs] = useState(new Set([]));

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const onToggleFilter = () => {
    const filterOn = !filterEvents;
    setFilterEvents(filterOn);

    if (filterOn) {
      setDisplayEventsList(eventsList.filter((value) => {
        for (const club of value.clubs) {
          if (userClubs.has(club)) {
            return true;
          }
        }
        if (value === selectedEvent) {
          setSelectedEvent(null);
        }
        return false;
      }));
    } else {
      setDisplayEventsList(eventsList);
    }
  };

  useEffect(() => {
    // This effect runs only once on mount to set the initial state
    if (cid) {
      setUserClubs(new Set([cid]));
    }
  }, [cid]); // Only depends on `cid`

  useEffect(() => {
    // This effect runs only once on mount or when `sid` changes
    if (sid) {
      $.ajax({
        type: 'GET',
        url: `../db/api/posts/sid/${sid}`,
        dataType: 'json'
      }).then(response => {
        const { clubs } = response.document;
        setUserClubs(new Set(clubs));
      }).catch(error => {
        console.error(`Error fetching details for post ${sid}:`, error);
      });
    }
  }, [sid]);

  useEffect(() => {
    const getEvents = () => {
      $.ajax({
        type: 'GET',
        url: '../db/api/posts',
        dataType: "json",
        success: function(response) {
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
          url: `../db/api/posts/${id}`,
          dataType: 'json'
        }).then(response => {
          // Assuming 'response' has the necessary data and is structured as needed.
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
        // Filter out null values in case of any errors
        setEventsList(events.filter(event => event));
        setDisplayEventsList(events.filter(event => event));
      });
    };

    getEvents();
  }, []);

  return (
    <div>
      {userClubs.size !== 0 && (cid != null || sid != null) && <label class="inline-flex items-center cursor-pointer">
        <input type="checkbox" value="" class="sr-only peer" onChange={onToggleFilter} />
        <div class="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
        <span class="ms-3 text-sm font-medium text-inherit dark:text-inherit">Only show posts from my clubs</span>
      </label>}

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
  console.log(event.image)
  return (
    <div className="modal p-6 bg-white rounded-lg shadow-md flex items-center justify-between">
      <div className="flex-1 mr-6">
        <h2 className="text-xl font-semibold mb-4">{event.title}</h2>
        <p className="text-gray-600 mb-4">{event.description}</p>

        <div className="mb-6">
          <p className="text-gray-400 mb-2">Makers of the Post</p>
          <ul>
            {peeps.map(name => (
              <li key={name} className="mb-1">{name}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <p className="text-gray-400 mb-2">Hosts of the Posts</p>
          <ul>
            {orgs.map(name => (
              <li key={name} className="mb-1">{name}</li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <p className="text-gray-400 mb-2">Tags:</p>
          <div className="flex flex-wrap">
            {event.tags.split(',').map(tag => (
              <span key={tag.trim()} className="inline-block bg-gray-300 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{tag.trim()}</span>
            ))}
          </div>
        </div>

        <button onClick={onClose} className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Close</button>
      </div>

      <div className="flex-1">
        <img src={event.image} alt="Event depiction" className="w-full rounded-md mb-4" />
      </div>
    </div>


  );
};

export default DisplayPost;
