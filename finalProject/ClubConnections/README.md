# ClubConnections
Description:



## Midterm Updates
- API Setup
- Basic Layout for Data
- React pages for some Data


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

## How JSON Works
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

## Image Sources
- https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Finterlude-cdn-blob-prod.azureedge.net%2Finterlude-blob-storage-prod%2F2013%2F09%2F04concert21.jpg&f=1&nofb=1&ipt=c8849605076011c0d6ab4cb6a0765f871f87628bc812dbb187eee4bee0559799&ipo=images
- 