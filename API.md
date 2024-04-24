# Club Connections API

## ```GET /api/threads``` - Get a user's threads

### Parameters

```id``` - User's ID

```type``` - User's type ("student" or "club")

## ```GET /api/threads/:threadId``` - Get all messages from a thread

```threadId``` - Thread ID to get messages from

## ```POST /api/threads``` - Create a new thread

### Body

```json
{
"participant1": {
"id": String,
"type": String
},
"participant2": {
"id": String,
"type": String
}
}
```

```id``` - User's ID

```type``` - User's type ("student" or "club")


## ```POST /api/threads/:threadId``` - Send a message

### Body

```json
{
"sender": {
"id": String,
"type": String
},
"recipient": {
"id": String,
"type": String
}
"messageText": String
}
```

```sender``` - The user sending the message

```recipient``` - The user receiving the message

```id``` - User's ID

```type``` - User's type ("student" or "club")

```messageText``` - The text of the message

