# ClubConnections

## Description:
Description:
The site consists of 4 main pages after you are logged in. The clubs page, the home page, the club admin page, and the admin page. These pages are all react pages in our react app src/pages folder. Many of them utilitze components found in the src/components folder. We tried to compartamentalize the react components and the database functions as much as possible. This also lead to a great amount of database functions and functionality. 

## How MONGO Structure Works:

### Clubs

- officers
  - keys to users
- memebers
  - keys to users
- posts
  - keys to posts
- announcements
  - keys to announcements

### Students

- firstName
- lastName
- password
  - hex protected string
- clubs
  - keys to clubs
- posts
  - keys to posts
- announcments
  - keys to announments

### Posts

- userPost
  - String with a key to a user
- clubPost
  - keys to clubs
- title
  - 100 characters limited string
- description
  - 200 characters limited string
- information
  - 1000 characters limited string
- image
  - url to image (including to server image)
- tags
  - can add up to ten tags (including users and premade tags)

### Announcments

- userPost
  - String with a key to a user
- clubPost
  - keys to clubs
- title
  - 100 characters limited string
- description
  - 200 characters limited string
- tags
  - can add up to ten tags (including users and premade tags)

## Making API Requests

- API requests are made to /api endpoints

## React Page Names
- posts
  - Bulk display of posts
- announcments
  - Bulk display of announcments
- clubs
  - Bulk display of clubs
- students
  - Bulk display of students
- postsSpecific
  - Specific display of id in posts
- announcmentsSpecific
  - Specific display of id in announcments
- clubsSpecific
  - Specific display of id in clubs
- studentsSpecific
  - Specific display of id in students

## How Mongo Works
- Clubs
  - officers
    - keys to users
  - memebers
    - keys to users
  - posts
    - keys to posts
  - announcements
    - keys to announcements

- Students 
  - firstName
  - lastName
  - email
  - password
    - hex protected string
  - clubs
    - keys to clubs
  - posts
    - keys to posts
  - announcments
    - keys to announments

- Posts
  - userPost
    - String with a key to a user
  - clubPost 
    - keys to clubs
  - title
    - 100 characters limited string
  - description
    - 200 characters limited string
  - information
    - 1000 characters limited string
  - image
    - url to image (including to server image)
  - tags
    - can add up to ten tags (including users and premade tags)

- Announcments
  - userPost
    - String with a key to a user
  - clubPost 
    - keys to clubs
  - title
    - 100 characters limited string
  - description
    - 200 characters limited string
  - tags
    - can add up to ten tags (including users and premade tags)

## Sources
- https://http.cat/ (For figuring out server.js responses)
- https://blog.developer.adobe.com/passing-data-from-server-to-the-react-app-55d42d49ba06 (Helped us figure out passing data!)
- https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient
- https://www.geeksforgeeks.org/how-to-set-space-between-the-flexbox/
- https://headlessui.com/react/tabs#installation
- https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient
- https://www.geeksforgeeks.org/how-to-set-space-between-the-flexbox/
- https://headlessui.com/react/tabs#installation
- https://leejjon.medium.com/create-a-react-app-served-by-express-js-node-js-and-add-typescript-33705be3ceda
- https://weekendgrowth.com/where-store-images-website/
- https://reactrouter.com/en/main/start/tutorial
- https://www.tailwindreact.com/application-ui/forms/date-pickers
- https://github.com/OMikkel/tailwind-datepicker-react/blob/master/src/Components/Views/Years.tsx
- https://retool.com/blog/best-react-calendar-components
- https://jquense.github.io/react-big-calendar/examples/index.html?path=/docs/examples--example-1
- https://github.com/jquense/react-big-calendar/blob/master/stories/demos/exampleCode/basic.js
- https://www.npmjs.com/package/react-date-range
- https://github.com/stephane-monnot/react-vertical-timeline/blob/master/src/VerticalTimelineElement.js
- https://blog.logrocket.com/comparing-best-react-timeline-libraries/

## Images
- Images for posts have been generated through ai and stored on imagur. This will be temporary as actual events will have posts made by clubs
- Images for the clubs logos have been taken from the union website, they are the images that are used the represent the club there


# Future
- Personalized feed
- Connect with clubs and union
- Adding flagging for inappropriate messages
- Adding the Wiki using MERN
- Only available in PHP currently, but some projects may change that!
- Continued implementation of the messaging system
- Continued security
- Ability to switch “views” for officers of clubs
- Some general formatting
- Continuing to develop our design, such that it can be plug and play with React!