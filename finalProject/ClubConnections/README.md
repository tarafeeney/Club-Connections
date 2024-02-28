# ClubConnections

## Description:

## Midterm updates:

- API Setup
- Basic Layout for Data

## How JSON Works:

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
