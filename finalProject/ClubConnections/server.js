require('dotenv').config();

// Initialize MongoDB client and database
const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB);
const db = client.db("ClubConnections");

// Import necessary modules
const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const passport = require('passport');
const MicrosoftStrategy = require('passport-microsoft').Strategy;
const MongoDBStore = require('connect-mongodb-session')(session);
const fs = require('fs');
const fetch = require('node-fetch');
const moment = require('moment');
const urlencodedParser = bodyParser.urlencoded({ extended: false })
const jwt = require('jsonwebtoken');

// Initialize Express app
const app = express();
const port = 3000;

// Use CORS middleware
app.use(cors());

// Serve static files from the 'build' directory
app.use('/', express.static(path.join(__dirname, './club-connections/build')));

// Parse JSON bodies
app.use(bodyParser.json());

// Student Schema
const studentSchema = {
  "firstName": "",
  "lastName": "",
  "email": "",
  "password": "",
  "clubs": [],
  "posts": [],
  "announcements": [],
};

// Initialize MongoDB session store
const store = new MongoDBStore({
  uri: process.env.MONGODB,
  collection: 'sessions'
});

// Configure Express session
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  store: store
}));

// Initialize Passport and session
app.use(passport.initialize());
app.use(passport.session());

// Serialize and deserialize user for Passport
passport.serializeUser(function (user, done) {
  done(null, user);
});

passport.deserializeUser(function (user, done) {
  done(null, user);
});

// JWT Setup
// Secret key for JWT
const secretKey = process.env.JWT_KEY;

async function generateToken(profile) {
  const email = profile.userPrincipalName;
  const parts = email.split('@');
  const username = parts[0]; // This will be the part before '@rpi.edu'

  const clubs = await db.collection('clubs').find({ officers: username }).toArray();
  const officerPush = clubs.map(club => club.cid); // Assuming club objects have a 'cid' field

  const person = await db.collection('people').findOne({ sid: username });

  let admin = false;
  if (person) {
    admin = person.admin;
  }

  // Create a payload for the token (can include any user information)
  const payload = {
    firstName: profile.name.givenName,
    lastName: profile.name.familyName,
    sid: username,
    officer: officerPush,
    isAdmin: admin,
    // Add any other relevant user information here
  };

  // Generate a JWT with the payload and secret key
  const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });

  return token;
}



module.exports = { generateToken };

// Configure Microsoft authentication strategy
passport.use(new MicrosoftStrategy({
  clientID: process.env.MICROSOFT_CLIENT_ID,
  clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
  callbackURL: 'http://localhost:3000/auth/microsoft/callback',
  authorizationURL: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
  tokenURL: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
  scope: ['https://graph.microsoft.com/user.read']
}, async function (accessToken, refreshToken, profile, done) {
  const token = await generateToken(profile);

  return done(null, { profile, token });
}));

// Start the server and connect to MongoDB
async function startServer() {
  await client.connect();
  console.log('MongoDB connected.');

  process.on('SIGINT', async () => {
    await client.close();
    await store.close();
    console.log('MongoDB connection closed.');
  });

  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}

startServer();

// Kill Switch
process.on('SIGINT', () => {
  console.log('Received SIGINT. Shutting down...');
  process.exit(0);
});

// Handle authentication routes
app.get('/auth/microsoft', passport.authenticate('microsoft'));

app.get('/auth/microsoft/callback', passport.authenticate('microsoft', { failureRedirect: '/' }), async (req, res) => {
  if (req.user.profile && req.user.profile.emails && req.user.profile.emails.length > 0 && req.user.profile.emails[0].value.endsWith('@rpi.edu')) {
    const email = req.user.profile.emails[0].value;
    const parts = email.split('@');
    const username = parts[0]; // This will be the part before '@rpi.edu'
    const existingStudent = await db.collection('people').findOne({ sid: username });
    if (existingStudent) {
      console.log('User already exists in database:', req.user.profile);

      req.session.isAdmin = existingStudent.admin;
      req.session.sid = existingStudent.sid;
      console.log('Session:', req.session);

      // Assume token is available in req.user.token
      const token = req.user.token;

      const jwt = require('jsonwebtoken');

      const decodedToken = jwt.decode(token, { complete: true });

      // Access the payload
      const payload = decodedToken.payload;

      // Print the payload
      console.log(payload);

      res.redirect(`/?token=${token}`);

    } else {
      console.log('New student:', req.user.profile);

      const collection = db.collection('people');

      try {
        // await client.connect();
        const highestIdDocument = await collection.find().sort({ id: -1 }).limit(1).toArray();

        let nextId = 0;
        if (highestIdDocument.length > 0) {
          nextId = highestIdDocument[0].id + 1;
        }

        const person = {
          firstName: req.user.profile.name.givenName,
          lastName: req.user.profile.name.familyName,
          sid: username,
          admin: false,
          clubs: [],
          posts: [],
          announcements: [],
          messages: [],
          id: nextId
        };

        const result = await collection.insertOne(person);

        if (result.acknowledged) {
          console.log('User added to database:', req.user.profile);
        }

        req.session.isAdmin = false;
        req.session.sid = username;

        const token = req.user.token;

        console.log(token);

        res.redirect(`/?token=${token}`);

      } catch (e) {
        console.log('Error user not added to database:', req.user.profile);
        res.redirect('/');
      }
    }
  } else {
    console.log('Unauthorized user:', req.user.profile);
    res.redirect('/');
  }
});


// Define a route for logging out
app.get('/logout', (req, res) => {
  console.log("Logged out session: ", req.session);
  req.logout((err) => {
    if (err) {
      console.error('Error during logout:', err);
      return res.status(500).send('Logout failed');
    }
    res.redirect('/');
  });
});

// Post
app.post('/posts', (req, res) => {
  const newPost = req.body;

  fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error reading data file.');
    }

    const fileData = JSON.parse(data);

    const exists = fileData.posts.some(post => post.title === newPost.title);
    if (exists) {
      return res.status(409).send('A post with the given title already exists.');
    }

    fileData.posts.push(newPost);

    fs.writeFile(path.join(__dirname, 'data.json'), JSON.stringify(fileData, null, 2), 'utf8', err => {
      if (err) {
        console.error(err);
        return res.status(500).send('Error writing data file.');
      }
      console.log({ message: 'Post added successfully', title: newPost.title, location: fileData.posts.length - 1 });
      res.status(201).send({ message: 'Post added successfully', title: newPost.title, location: fileData.posts.length - 1 });
    });
  });
});

// Get API Requests Bulk
app.get('/api/posts', (req, res) => {
  console.log('/api/posts');
  if (data['posts']) {
    try {
      res.json(data['posts']);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(500).json({ 'error': '500' });
  }
});

app.get('/api/announcements', (req, res) => {
  if (data['announcements']) {
    try {
      res.json(data['announcements']);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(500).json({ 'error': '500' });
  }
});

app.get('/api/clubs', (req, res) => {
  if (data['clubs']) {
    try {
      res.json(data['clubs']);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(500).json({ 'error': '500' });
  }
});

app.get('/api/students', (req, res) => {
  if (data['students']) {
    try {
      res.json(data['students']);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(500).json({ 'error': '500' });
  }
});

// Get API Requests Specified Id
app.get('/api/posts/:id', (req, res) => {
  if (data['posts'][`${req.params.id}`]) {
    try {
      res.json(data['posts'][`${req.params.id}`]);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(500).json({ 'error': '500' });
  }
});

app.get('/api/announcements/:id', (req, res) => {
  console.log(req.params.id)
  if (data['announcements'][`${req.params.id}`]) {
    try {
      res.json(data['announcements'][`${req.params.id}`]);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(404).json({ 'error': '404' });
  }
});

app.get('/api/clubs/:id', (req, res) => {
  let id = decodeURIComponent(req.params.id);
  console.log(id);
  if (data['clubs'][`${id}`]) {
    try {
      res.json(data['clubs'][`${id}`]);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(404).json({ 'error': '404' });
  }
});

app.get('/api/students/:id', (req, res) => {
  if (data['students'][`${req.params.id}`]) {
    try {
      res.json(data['students'][`${req.params.id}`]);
    } catch {
      res.status(500).json({ 'error': '500' });
    }
  } else {
    res.status(404).json({ 'error': '404' });
  }
});


// Delete
app.delete('/students/:id', async (req, res) => {
  const id = req.params.id;
  if (data['students'][id] !== undefined) {
    delete data['students'][id];
    if (await writeDataFile()) {
      res.sendStatus(200);
      readDataFile();
      return;
    }
  }

  res.status(404).send('Student not found');
});

app.put('/students/:id', async (req, res) => {
  const id = req.params.id;
  const body = req.body;

  const validateRes = validateJsonSchema(body, studentSchema);
  if (!validateRes.valid) {
    res.status(404).send(validateRes.message);
    return;
  }

  if (data['students'][id] !== undefined) {
    data['students'][id] = body;
    if (await writeDataFile()) {
      res.sendStatus(200);
      readDataFile();
      console.log(data);
      return;
    }
  }

  res.status(404).send('Student not found');
});


//database section

// people
// /get - gets a list of all of the people id numbers
app.get('/db/api/people/sid', async (req, res) => {
  const collection = db.collection('people');
  try {
    // await client.connect();
    const documents = await collection.find({}, { projection: { _id: 0, sid: 1 } }).toArray();
    const sids = documents.map(doc => doc.sid); // Converting ObjectId to String
    res.json({
      message: "IDs of people in collection",
      sids: sids
    });
  } catch (e) {
    console.error(e);
  }
});
// /get/:id gets a specific person
app.get('/db/api/people/sid/:sid', async (req, res) => {
  const collection = db.collection('people');
  try {
    // await client.connect();
    const document = await collection.findOne({ sid: req.params.sid }, { projection: { _id: 0 } });
    if (document) {
      res.json({
        message: "Person with sid from people collection",
        document: document
      });
    } else {
      res.status(404).json({ error: "Person with sid from the People collection not found" })
    }
  } catch (e) {
    console.error(e);
  }
});
// /get - gets a list of all of the people id numbers
app.get('/db/api/people', async (req, res) => {
  const collection = db.collection('people');
  try {
    // await client.connect();
    const documents = await collection.find({}, { projection: { _id: 0, id: 1 } }).toArray();
    const ids = documents.map(doc => doc.id); // Converting ObjectId to String
    res.json({
      message: "IDs of people in collection",
      ids: ids
    });
  } catch (e) {
    console.error(e);
  }
});
// /get/:id gets a specific person
app.get('/db/api/people/:id', async (req, res) => {
  const collection = db.collection('people');
  const id = parseInt(req.params.id);
  try {
    // await client.connect();
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      res.json({
        message: "Person with id from people collection",
        document: document
      });
    } else {
      res.status(404).json({ error: "Person with id from the People collection not found" })
    }
  } catch (e) {
    console.error(e);
  }
});

// post(sign up page)
// /post - this will be the sign up button, when there are valid fields full, we will allow a person to make an account and have it uploaded to the database
// app.post('/db/api/people', urlencodedParser, async (req, res) => {
//   const collection = db.collection('people');

//   if (!req.body.firstName || !req.body.lastName || !req.body.sid || !req.body.password) {
//     res.status(500).json({ error: 'Not all fields filled out' });
//   }

//   try {
//     // await client.connect();
//     const highestIdDocument = await collection.find().sort({ id: -1 }).limit(1).toArray();

//     let nextId = 0;
//     if (highestIdDocument.length > 0) {
//       nextId = highestIdDocument[0].id + 1;
//     }

//     const person = {
//       id: nextId,
//       firstName: req.body.firstName,
//       lastName: req.body.lastName,
//       sid: req.body.sid,
//       password: req.body.password,
//       clubs: [],
//       posts: [],
//       announcements: [],
//       messages: []
//     };

//     const result = await collection.insertOne(person);

//     if (result.acknowledged) {
//       //console.log('Article successfully appended with id:', result.insertedId);
//       res.status(200).json({ message: 'POST request successful, person added to system!', id: nextId });
//     } else {
//       throw new Error('Insertion of the person was not acknowledged.');
//     }
//   } catch (e) {
//     //console.error('Error with updating article:', e);
//     res.status(500).json({ error: 'Error with adding person.' });
//   }
// });

// put/:id(update profile page)
//The PUT logic on /db/:number should allow you to update an existing document.
app.put('/db/api/people/sid/:sid', urlencodedParser, async (req, res) => {
  const collection = db.collection('people');
  if (req.session) {
    if (req.session.sid == req.params.sid || req.session.isAdmin) {
      try {
        // await client.connect();

        const document = await collection.findOne({ sid: req.params.sid }, { projection: { _id: 0 } });
        if (!document) {
          res.status(404).json({ error: `Document with sid ${req.params.sid} from the people collection not found` })
          console.error("Document not found", 404);
        }
        else {
          const result = await collection.updateOne(
            { sid: req.params.sid },
            {
              $set: {
                firstName: req.body.firstName ? req.body.firstName : document.firstName,
                lastName: req.body.lastName ? req.body.lastName : document.lastName,
                clubs: req.body.clubs ? (req.body.clubs) : document.clubs,//document.clubs.concat(req.body.clubs) : document.clubs,
                // posts: req.body.posts ? (req.body.posts) : document.posts,//document.posts.concat(req.body.posts) : document.posts,
                // announcements: req.body.announcements ? (req.body.announcements) : document.announcements,//document.announcements.concat(req.body.announcements) : document.announcements,
                // messages: req.body.messages ? (req.body.messages) : document.messages,//document.messages.concat(req.body.messages) : document.messages,
              }
            }
          );

          if (req.body.clubs) {
            for (let i = 0; i < req.body.clubs.length; i++) {
              const club = await db.collection('clubs').findOne({ sid: req.body.clubs[i] });
              if (club) {
                await db.collection('clubs').updateOne(
                  { sid: req.body.clubs[i] },
                  {
                    $pull: { officers: req.params.sid, members: req.params.sid }
                  }
                );
              }
            }
          }
          if (result.acknowledged) {
            res.status(200).json({ message: `PUT request successful, ${document.firstName} successfully updated!` });
          } else {
            throw new Error('Persons info update not acknowledged.');
          }
        }
      } catch (e) {
        console.error('Error with updating the persons info:', e);
        res.status(500).json({ error: 'Error with updating the person.' });
      }
    } else {
      res.status(401).json({ msg: 'You are unauthorized to make this change!' });
    }
  } else {
    res.status(401).json({error : 'Permission denied!' });
  }
});
// /put/:id - can make updates to your personal info
app.put('/db/api/people/:id', urlencodedParser, async (req, res) => {
  const collection = db.collection('people');
  const id = parseInt(req.params.id);
  if (req.session) {
    if (req.session.sid == req.params.sid || req.session.isAdmin) {
      try {
        // await client.connect();
    
        const document = await collection.findOne({ id }, { projection: { _id: 0 } });
        if (!document) {
          res.status(404).json({ error: "Document with id from the people collection not found" })
          console.error("Document not found", 404);
        }
        else {
          const result = await collection.updateOne(
            { id },
            {
              $set: {
                firstName: req.body.firstName ? req.body.firstName : document.firstName,
                lastName: req.body.lastName ? req.body.lastName : document.lastName,
                password: req.body.password ? req.body.password : document.password,
                officers: req.body.officers ? req.body.officers : document.officers,
                members: req.body.officers ? req.body.officers : document.officers,
                posts: req.body.posts ? (req.body.posts) : document.posts,//document.posts.concat(req.body.posts) : document.posts,
                announcements: req.body.announcements ? (req.body.announcements) : document.announcements,//document.announcements.concat(req.body.announcements) : document.announcements,
                messages: req.body.messages ? (req.body.messages) : document.messages,//document.messages.concat(req.body.messages) : document.messages,
              }
            }
          );
    
          if (result.acknowledged) {
            res.status(200).json({ message: `PUT request successful, ${document.name} successfully updated!` });
          } else {
            throw new Error('Persons info update not acknowledged');
          }
        }
      } catch (e) {
        console.error('Error with updating the persons info:', e);
        res.status(500).json({ error: 'Error with updating the persons info.' });
      }
    } else {
      res.status(401).json({error : 'Permission denied!' });
    }
  } else {
    res.status(401).json({error : 'Permission denied!' });
  }
});

// delete/sid/:sid(delete profile page)
app.delete('/db/api/people/sid/:sid', async (req, res) => {
  const collection = db.collection('people');
  try {
    const document = await collection.findOne({ sid: req.params.sid }, { projection: { _id: 0 } });
    if (document) {
      const result = await collection.deleteOne({ sid: req.params.sid });
      res.json({ message: `DELETE request successful, person document deleted!` });
    } else {
      res.json({ message: "OK" })
    }
  } catch (e) {
    console.error(e);
  }
});
// delete/:id(delete profile page)
app.delete('/db/api/people/:id', async (req, res) => {
  const collection = db.collection('people');
  const id = parseInt(req.params.id);
  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      const result = await collection.deleteOne({ id });
      res.json({ message: `DELETE request successful, person document deleted!` });
    } else {
      res.json({ message: "OK" })
    }
  } catch (e) {
    console.error(e);
  }
});



// clubs
// /get - gets a list of all of the clubs cids
app.get('/db/api/clubs/cid', async (req, res) => {
  const collection = db.collection('clubs');
  try {
    const documents = await collection.find({}, { projection: { _id: 0, cid: 1 } }).toArray();
    const cid = documents.map(doc => doc.cid);
    res.json({
      message: "Club ids of clubs in collection",
      cid
    });
  } catch (e) {
    console.error(e);
  }
});
// /get/:id gets a specific club
app.get('/db/api/clubs/cid/:cid', async (req, res) => {
  const collection = db.collection('clubs');
  try {
    const document = await collection.findOne({ cid: req.params.cid }, { projection: { _id: 0 } });
    if (document) {
      res.json({
        message: `${req.params.cid} info from club collection`,
        document
      });
    } else {
      res.status(404).json({ error: `${req.params.cid} info not found in club collection` })
    }
  } catch (e) {
    console.error(e);
  }
});
//gets a list of all the clubs id numbers
app.get('/db/api/clubs/', async (req, res) => {
  const collection = db.collection('clubs');
  try {
    // Get all clubs and include the members array
    const allClubs = await collection.find({}, { projection: { _id: 0, id: 1, members: 1 } }).toArray();

    if (req.session && req.session.sid) {
      const userClubs = allClubs.filter(club => club.members.includes(req.session.sid));
      const userClubIds = userClubs.map(club => club.id);
      const orderedClubs = [...userClubIds, ...allClubs.map(club => club.id).filter(clubId => !userClubIds.includes(clubId))];
      res.json({
        message: "Club ids of clubs in collection",
        id: orderedClubs
      });
    } else {
      const id = allClubs.map(doc => doc.id);
      res.json({
        message: "Club ids of clubs in collection",
        id
      });
    }
  } catch (e) {
    console.error(e);
  }
});
// /get/:id gets a specific club
app.get('/db/api/clubs/:id', async (req, res) => {
  const collection = db.collection('clubs');
  const id = parseInt(req.params.id);

  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      // Check if the user is a member of the club
      if (req.session && req.session.sid) {
        const userIsMember = document.members.includes(req.session.sid);
        // Add the 'joined' field to the document
        const documentWithJoined = { ...document, joined: userIsMember };
        res.json({
          message: `${req.params.id} info from club collection`,
          document: documentWithJoined
        });
      } else {
        res.json({
          message: `${req.params.id} info from club collection`,
          document
        });
      }
    } else {
      res.status(404).json({ error: `${req.params.id} info not found in club collection` })
    }
  } catch (e) {
    console.error(e);
  }
});

app.get('/db/api/clubs/announcements/:cid', async (req, res) => {
  //returns the announcements for a specific club based on the cid entered
  const collection = db.collection('announcements');
  const cid = req.params.cid;

  try {
    const announcements = await collection.find({ clubs: cid }).toArray();

    res.json(announcements);
  } catch (e) {
    console.error('Error:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/db/api/clubs/posts/:cid', async (req, res) => {
  //returns the posts for a specific club based on the cid entered
  const collection = db.collection('posts');
  const cid = req.params.cid;

  try {
    const posts = await collection.find({ clubs: cid }).toArray();

    res.json(posts);
  } catch (e) {
    console.error('Error:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// post register a new clubs
app.post('/db/api/clubs', urlencodedParser, async (req, res) => {
  if (req.session && req.session.isAdmin) {
    const collection = db.collection('clubs');
  
    if (!req.body.name || !req.body.logo || !req.body.bio || !req.body.cid) {
      res.status(500).json({ error: 'Not all fields filled out' });
    }
  
    try {
      const document = await collection.findOne({ cid: req.params.cid }, { projection: { _id: 0 } });
      if ((req.body.cid).length != 3 || document) {
        res.status(500).json({ error: 'Invalid cid' });
      } else {
        const highestIdDocument = await collection.find().sort({ id: -1 }).limit(1).toArray();
  
        let nextId = 0;
        if (highestIdDocument.length > 0) {
          nextId = highestIdDocument[0].id + 1;
        }
  
        const club = {
          id: nextId,
          name: req.body.name,
          cid: req.body.cid,
          logo: req.body.logo,
          bio: req.body.bio,
          officers: [],
          members: [],
          posts: [],
          announcements: [],
          messages: []
        };
  
        const result = await collection.insertOne(club);
  
        if (result.acknowledged) {
          //console.log('Article successfully appended with id:', result.insertedId);
          res.status(200).json({ message: 'POST request successful, club added to system!', id: nextId });
        } else {
          throw new Error('Club insertion to people not acknowledged.');
        }
      }
    } catch (e) {
      res.status(500).json({ error: 'Error with adding club.' });
    }
  } else {
    res.status(401).json({error : 'Permission denied!' });
  }
});

// put/:cid(update clubs info)
app.put('/db/api/clubs/cid/:cid', urlencodedParser, async (req, res) => {
  if (req.session) {
    const collection = db.collection('clubs');
    try {
      const document = await collection.findOne({ cid: req.params.cid }, { projection: { _id: 0 } });
      if (!document) {
        res.status(404).json({ error: `Document with cid ${req.params.cid} from the clubs collection not found` })
        console.error("Document not found", 404);
      }
      else {
        const result = await collection.updateOne(
          { cid: req.params.cid },
          {
            $set: {
              name: req.body.name ? req.body.name : document.name,
              logo: req.body.logo ? req.body.logo : document.logo,
              bio: req.body.bio ? req.body.bio : document.bio,
              officers: req.body.officers ? (req.body.officers) : document.officers,
              members: req.body.members ? req.body.members : document.members,
              // posts: req.body.posts ? document.posts.concat(req.body.posts) : document.posts,
              // announcements: req.body.announcements ? document.announcements.concat(req.body.announcements) : document.announcements,
              // messages: req.body.messages ? document.messages.concat(req.body.messages) : document.messages,
            }
          }
        );
  
        if (result.acknowledged) {
          res.status(200).json({ message: `PUT request successful, ${document.name} successfully updated!` });
        } else {
          throw new Error('Club info update not acknowledged');
        }
      }
    } catch (e) {
      console.error('Error with updating the club info:', e);
      res.status(500).json({ error: 'Error with updating the club info.' });
    }
  } else {
    res.status(401).json({error : 'Permission denied!' });
  }
});

// Update member list
app.put('/db/api/clubs/updatemembers/:cid', urlencodedParser, async (req, res) => {
  if (req.session) {
    const collection = db.collection('clubs');
    const peopleCollection = db.collection('people');
    let errorMessage = '';

    try {
      const document = await collection.findOne({ cid: req.params.cid });
      if (!document) {
        res.status(404).json({ error: `Document with cid ${req.params.cid} not found in clubs collection` });
        return;
      }

      // Check if the current user is an officer of the club or an admin
      if (document.officers.includes(req.session.sid) || req.session.isAdmin) {
        // Members to add or remove received in the request body
        const { add = [], remove = [] } = req.body;
        let badPeeps = [];

        // Check validity of members to add
        const validAdders = await Promise.all(add.map(async (peep) => {
          const person = await peopleCollection.findOne({ sid: peep });
          if (!person) {
            badPeeps.push(peep);
            return false;
          }
          return true;
        }));

        // Check validity of members to remove
        const validDetractors = await Promise.all(remove.map(async (peep) => {
          const person = await peopleCollection.findOne({ sid: peep });
          if (!person) {
            badPeeps.push(peep);
            return false;
          }
          return true;
        }));

        // Create error messages based on validation
        if (!validAdders.every(Boolean)) {
          errorMessage += "There are invalid individuals being added. ";
        }
        if (!validDetractors.every(Boolean)) {
          errorMessage += "There are invalid members being removed. ";
        }

        if (errorMessage) {
          res.status(400).json({ error: errorMessage, badPeople: badPeeps });
          return;
        }

        // Execute member update operations if validations pass
        const removalResult = await collection.updateOne(
          { cid: req.params.cid },
          {
            $pullAll: { members: remove, officers: remove }
          }
        );

        // Remove the club from the clubs list of removed members
        await peopleCollection.updateMany(
          { sid: { $in: remove } },
          {
            $pull: { clubs: req.params.cid }
          }
        );

        if (removalResult.acknowledged) {
          res.status(200).json({ message: `Club members updated successfully for CID ${req.params.cid}` });
        } else {
          throw new Error('Update operation failed to execute properly.');
        }
      } else {
        res.status(401).json({ error: 'Permission denied!' });
      }
    } catch (e) {
      console.error('Error with updating the club members:', e);
      res.status(500).json({ error: 'Internal server error with updating the club members.' });
    }
  } else {
    res.status(401).json({ error: 'Permission denied!' });
  }
});



//update officer list
app.put('/db/api/clubs/updateofficers/:cid', urlencodedParser, async (req, res) => {
  if (req.session) {
    const collection = db.collection('clubs');
    const peopleCollection = db.collection('people');
    let errorMessage = '';
  
    try {
      const document = await collection.findOne({ cid: req.params.cid });
      if (!document) {
        res.status(404).json({ error: `Document with cid ${req.params.cid} not found in clubs collection` });
        return;
      }

      // Check if the current user is an officer of the club or an admin
      if (document.officers.includes(req.session.sid) || req.session.isAdmin) {
        // Officers to add or remove received in the request body
        const { add = [], remove = [] } = req.body;
        let badPeeps = [];
    
        // Check validity of officers to add
        const validAdders = await Promise.all(add.map(async (peep) => {
          const person = await peopleCollection.findOne({ sid: peep });
          if (!person) {
            badPeeps.push(peep);
            return false;
          }
          return true;
        }));
    
        // Check validity of officers to remove
        const validDetractors = await Promise.all(remove.map(async (peep) => {
          const person = await collection.findOne({ sid: peep });
          if (!person) {
            badPeeps.push(peep);
            return false;
          }
          return true;
        }));
    
        // Create error messages based on validation
        if (!validAdders.every(Boolean)) {
          errorMessage += "There are invalid individuals being added. ";
        }
        if (!validDetractors.every(Boolean)) {
          errorMessage += "There are invalid officers being removed. ";
        }
    
        if (errorMessage) {
          res.status(400).json({ error: errorMessage, badPeople: badPeeps });
          return;
        }
    
        // Execute member update operations if validations pass
        const removalResult = await collection.updateOne(
          { cid: req.params.cid },
          {
            $pullAll: { officers: remove }
          }
        );
    
        let addResult = { acknowledged: false };
        if (removalResult.acknowledged && add.length > 0) {
          // Add new officers to members if they are not already members
          const newMembers = add.filter(peep => !document.members.includes(peep));
          if (newMembers.length > 0) {
            await collection.updateOne(
              { cid: req.params.cid },
              {
                $addToSet: { members: { $each: newMembers } }
              }
            );
    
            // Add the club CID to new members' clubs array
            await peopleCollection.updateMany(
              { sid: { $in: newMembers } },
              {
                $addToSet: { clubs: req.params.cid }
              }
            );
          }
    
          // Add new officers
          addResult = await collection.updateOne(
            { cid: req.params.cid },
            {
              $addToSet: { officers: { $each: add } }
            }
          );
        }
    
        if (addResult.acknowledged) {
          res.status(200).json({ message: `Club officers updated successfully for CID ${req.params.cid}` });
        } else if (removalResult.acknowledged && add.length === 0) {
          res.status(200).json({ message: `Officers removed successfully, no new officers to add for CID ${req.params.cid}` });
        } else {
          throw new Error('Update operation failed to execute properly.');
        }
      } else {
        res.status(401).json({ error: 'Permission denied!' });
      }
    } catch (e) {
      console.error('Error with updating the club officers:', e);
      res.status(500).json({ error: 'Internal server error with updating the club officers.' });
    }
  } else {
    res.status(401).json({ error: 'Permission denied!' });
  }
});



// /put/:id - (update clubs info)
app.put('/db/api/clubs/:id', urlencodedParser, async (req, res) => {
  if (req.session) {
    const collection = db.collection('clubs');
    const id = parseInt(req.params.id);
    try {
      const document = await collection.findOne({ id }, { projection: { _id: 0 } });
      if (!document) {
        res.status(404).json({ error: `Document with id ${req.params.id} from the people collection not found` })
        console.error("Document not found", 404);
        return;
      }

      // Check if the current user is an officer of the club or an admin
      if (document.officers.includes(req.session.sid) || req.session.isAdmin) {
        const result = await collection.updateOne(
          { id },
          {
            $set: {
              name: req.body.name ? req.body.name : document.name,
              logo: req.body.logo ? req.body.logo : document.logo,
              bio: req.body.bio ? req.body.bio : document.bio,
              officers: req.body.officers ? req.body.officers : document.officers,
              members: req.body.members ? req.body.members : document.members,
              // posts: req.body.posts ? document.posts.concat(req.body.posts) : document.posts,
              // announcements: req.body.announcements ? document.announcements.concat(req.body.announcements) : document.announcements,
              // messages: req.body.messages ? document.messages.concat(req.body.messages) : document.messages,
            }
          }
        );

        if (result.acknowledged) {
          res.status(200).json({ message: `PUT request successful, ${document.firstName} successfully updated!` });
        } else {
          throw new Error('Club info update not acknowledged');
        }
      } else {
        res.status(401).json({ error: 'Permission denied!' });
      }
    } catch (e) {
      console.error('Error with updating the person club info:', e);
      res.status(500).json({ error: 'Error with updating the club info.' });
    }
  } else {
    res.status(401).json({ error: 'Permission denied!' });
  }
});


// delete/cid/:cid(delete club account)
app.delete('/db/api/clubs/cid/:cid', async (req, res) => {
  const collection = db.collection('clubs');
  try {
    const document = await collection.findOne({ cid: req.params.cid }, { projection: { _id: 0 } });
    if (document) {
      const result = await collection.deleteOne({ cid: req.params.cid });
      res.json({ message: `DELETE request successful, person document deleted!` });
    } else {
      res.json({ message: "OK" })
    }
  } catch (e) {
    console.error(e);
  }
});
// delete/:id(delete club account)
app.delete('/db/api/clubs/:id', async (req, res) => {
  if (req.session && req.session.isAdmin) {
    const collection = db.collection('clubs');
    const id = parseInt(req.params.id);
    try {
      const document = await collection.findOne({ id }, { projection: { _id: 0 } });
      if (document) {
        const result = await collection.deleteOne({ id });
        res.json({ message: `DELETE request successful, person document deleted!` });
      } else {
        res.json({ message: "OK" })
      }
    } catch (e) {
      console.error(e);
    }
  } else {
    res.status(401).json({error : 'Permission denied!' });
  }
});


//announcements
//get list of announcement ids
app.get('/db/api/announcements/', async (req, res) => {
  const collection = db.collection('announcements');
  try {
    const documents = await collection.find({}, { projection: { _id: 0, id: 1 } }).toArray();
    const id = documents.map(doc => doc.id);
    res.json({
      message: "Announcement ids in collection",
      id
    });
  } catch (e) {
    console.error(e);
  }
});
// /get/:id gets a specific announcement
app.get('/db/api/announcements/:id', async (req, res) => {
  const collection = db.collection('announcements');
  const id = parseInt(req.params.id);

  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      res.json({
        message: `${req.params.id} info from announcement collection`,
        document
      });
    } else {
      res.status(404).json({ error: `${req.params.id} info not found in announcement collection` })
    }
  } catch (e) {
    console.error(e);
  }
});

//make an announcement and connect it to its authors
app.post('/db/api/announcements', urlencodedParser, async (req, res) => {
  const collection = db.collection('announcements');
  const clubsCollection = db.collection('clubs');
  const peopleCollection = db.collection('people');

  let validPeople = true;
  let validClubs = true;
  let errorMessage = ``;
  let document;

  const people = req.body.people;
  const clubs = req.body.clubs;
  const title = req.body.title;
  const description = req.body.description;
  const date = req.body.date;
  const tags = req.body.tags;

  if (!people || !clubs || !title || !description || !date || !tags) {
    res.status(500).json({ error: 'Not all fields filled out' });
  } else {

    try {
      people.forEach(async function (person) {
        document = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
        if (!document) { validPeople = false; }
      });
      clubs.forEach(async function (club) {
        document = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
        if (!document) { validClubs = false; }
      });
      if (!validPeople) { errorMessage += "There are invalid people"; }
      if (!validClubs) { errorMessage += "\nThere are invalid clubs"; }
      if (!validClubs || !validPeople) {
        res.status(500).json({ error: errorMessage });
      } else {
        const highestIdDocument = await collection.find().sort({ id: -1 }).limit(1).toArray();

        let nextId = 0;
        if (highestIdDocument.length > 0) {
          nextId = highestIdDocument[0].id + 1;
        }

        announcement = {
          id: nextId,
          people,
          clubs,
          title,
          description,
          date,
          tags
        };

        const result = await collection.insertOne(announcement);

        if (result.acknowledged) {
          //console.log('Article successfully appended with id:', result.insertedId);        
          people.forEach(async function (person) {
            document = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
            const miniresult = await peopleCollection.updateOne(
              { sid: person },
              {
                $set: {
                  announcements: document.announcements.concat([nextId])
                }
              }
            );
            if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to author" }); }
          });

          clubs.forEach(async function (club) {
            clubDocument = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
            const miniresult = await clubsCollection.updateOne(
              { cid: club },
              {
                $set: {
                  announcements: clubDocument.announcements.concat([nextId])
                }
              }
            );
            if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to club" }); }
          });
          res.status(200).json({ message: 'POST request successful, announcement added to system!', id: nextId });
        } else {
          throw new Error('Announcement insertion not acknowledged.');
        }
      }
    } catch (e) {
      res.status(500).json({ error: 'Error with adding announcement.' });
    }
  }
});

//update an announcement with this id
app.put('/db/api/announcements/:id', urlencodedParser, async (req, res) => {
  const collection = db.collection('announcements');
  const id = parseInt(req.params.id);
  const title = req.body.title;
  const description = req.body.description;
  const date = req.body.date;
  const tags = req.body.tags;
  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (!document) {
      res.status(404).json({ error: `Document with id ${req.params.id} from the announcement collection not found` })
      console.error("Document not found", 404);
    }
    else {
      const result = await collection.updateOne(
        { id },
        {
          $set: {
            title: title ? title : document.title,
            description: description ? description : document.description,
            date: date ? date : document.date,
            tags: tags ? tags : document.tags
          }
        }
      );

      if (result.acknowledged) {
        res.status(200).json({ message: `PUT request successful, ${document.title} successfully updated!` });
      } else {
        throw new Error('Announcement info update not acknowledged');
      }
    }
  } catch (e) {
    console.error('Error with updating the announcement:', e);
    res.status(500).json({ error: 'Error with updating the announcement.' });
  }
});

//delete the announcement with this id
app.delete('/db/api/announcements/:id', async (req, res) => {
  const collection = db.collection('announcements');
  const peopleCollection = db.collection('people');
  const clubsCollection = db.collection('clubs');
  const id = parseInt(req.params.id);
  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      (document.people).forEach(async function (person) {
        const personDocument = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
        const miniresult = await peopleCollection.updateOne(
          { sid: person },
          { $pull: { announcements: document.id } }
        );
        if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to author" }); }
      });

      (document.clubs).forEach(async function (club) {
        const clubDocument = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
        const miniresult = await clubsCollection.updateOne(
          { cid: club },
          { $pull: { announcements: document.id } }
        );
        if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to club" }); }
      });
      const result = await collection.deleteOne({ id });

      res.json({ message: `DELETE request successful, announcement deleted!` });
    } else {
      res.json({ message: "OK" })
    }
  } catch (e) {
    console.error(e);
  }
});

// posts - you can make, look at, and delete posts, there will be no way to update them
// get
// /get - gets a list of all the posts ids
app.get('/db/api/posts/', async (req, res) => {
  const collection = db.collection('posts');
  try {
    const documents = await collection.find({}, { projection: { _id: 0, id: 1 } }).toArray();
    const id = documents.map(doc => doc.id);
    res.json({
      message: "Post ids in collection",
      id
    });
  } catch (e) {
    console.error(e);
  }
});
// /get/:id - get a specific post
app.get('/db/api/posts/:id', async (req, res) => {
  const collection = db.collection('posts');
  const id = parseInt(req.params.id);

  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      res.json({
        message: `${req.params.id} info from posts collection`,
        document
      });
    } else {
      res.status(404).json({ error: `${req.params.id} info not found in posts collection` })
    }
  } catch (e) {
    console.error(e);
  }
});

// post(make a post)
// /post - form for all of the post information
app.post('/db/api/posts', urlencodedParser, async (req, res) => {
  const collection = db.collection('posts');
  const clubsCollection = db.collection('clubs');
  const peopleCollection = db.collection('people');

  let validPeople = true;
  let validClubs = true;
  let errorMessage = ``;
  let document;
  console.log(req.body);
  const people = req.body.people;
  const clubs = req.body.clubs;
  const title = req.body.title;
  const description = req.body.description;
  const image = req.body.image;
  const startDate = req.body.startDate;
  const endDate = req.body.endDate;
  const tags = req.body.tags;

  if (people.length === 0 || clubs.length === 0 || !title || !description || !image || !startDate || !endDate || !tags) {
    let erMes = 'Not all fields filled out';
    if (people.length === 0) { erMes += '\nNeed people'; }
    if (clubs.length === 0) { erMes += '\nNeed clubs'; }
    if (!title) { erMes += '\nNeed title'; }
    if (!description) { erMes += '\nNeed description'; }
    if (!image) { erMes += '\nNeed image'; }
    if (!startDate) { erMes += '\nNeed start date'; }
    if (!tags) { erMes += '\nNeed tags'; }

    res.status(500).json({ error: erMes });
  } else {

    try {
      people.forEach(async function (person) {
        document = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
        if (!document) { validPeople = false; }
      });
      clubs.forEach(async function (club) {
        document = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
        if (!document) { validClubs = false; }
      });
      if (!validPeople) { errorMessage += "There are invalid people"; }
      if (!validClubs) { errorMessage += "\nThere are invalid clubs"; }
      if (!validClubs || !validPeople) {
        res.status(500).json({ error: errorMessage });
      }


      else {
        const highestIdDocument = await collection.find().sort({ id: -1 }).limit(1).toArray();

        let nextId = 0;
        if (highestIdDocument.length > 0) {
          nextId = highestIdDocument[0].id + 1;
        }

        const post = {
          id: nextId,
          people,
          clubs,
          title,
          description,
          image,
          startDate,
          endDate,
          tags
        };

        const result = await collection.insertOne(post);

        if (result.acknowledged) {
          //console.log('Article successfully appended with id:', result.insertedId);        
          people.forEach(async function (person) {
            document = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
            const miniresult = await peopleCollection.updateOne(
              { sid: person },
              {
                $set: {
                  posts: document.posts.concat([nextId])
                }
              }
            );
            if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to author" }); }
          });

          clubs.forEach(async function (club) {
            clubDocument = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
            const miniresult = await clubsCollection.updateOne(
              { cid: club },
              {
                $set: {
                  posts: clubDocument.posts.concat([nextId])
                }
              }
            );
            if (!miniresult.acknowledged) { res.status(500).json({ error: "announcement not added to club" }); }
          });
          res.status(200).json({ message: 'POST request successful, announcement added to system!', id: nextId });
        } else {
          throw new Error('Announcement insertion not acknowledged.');
        }
      }
    } catch (e) {
      res.status(500).json({ error: 'Error with adding announcement.' });
    }
  }
});

// delete(remove post button)
app.delete('/db/api/posts/:id', async (req, res) => {
  const collection = db.collection('posts');
  const peopleCollection = db.collection('people');
  const clubsCollection = db.collection('clubs');
  const id = parseInt(req.params.id);
  try {
    const document = await collection.findOne({ id }, { projection: { _id: 0 } });
    if (document) {
      (document.people).forEach(async function (person) {
        const personDocument = await peopleCollection.findOne({ sid: person }, { projection: { _id: 0 } });
        const miniresult = await peopleCollection.updateOne(
          { sid: person },
          { $pull: { posts: document.id } }
        );
        if (!miniresult.acknowledged) { res.status(500).json({ error: "post not added to author" }); }
      });

      (document.clubs).forEach(async function (club) {
        const clubDocument = await clubsCollection.findOne({ cid: club }, { projection: { _id: 0 } });
        const miniresult = await clubsCollection.updateOne(
          { cid: club },
          { $pull: { posts: document.id } }
        );
        if (!miniresult.acknowledged) { res.status(500).json({ error: "post not added to club" }); }
      });
      const result = await collection.deleteOne({ id });

      res.json({ message: `DELETE request successful, post deleted!` });
    } else {
      res.json({ message: "OK" })
    }
  } catch (e) {
    console.error(e);
  }
});

/*
 * =============================================================================
 * Threads/Messages
 * =============================================================================
 */

// Used to validate JSON object [json] against a reference JSON object [schema], 
// checking if the JSON object contains the same properties as the schema, and 
// their types match. Also removes properties that aren't in schema and attempts 
// to convert to numbers when necessary.
//
// returns an object with properties: valid, message
//  - valid: true if [json] matches schema specified by [schema], false if not
//  - message: string containing messages for why [json] is invalid
function validateJsonSchema(json, schema, parentPropertyName = '') {
  const resObj = {
    "valid": true,
    "message": ""
  };

  const messageArr = [];

  if (parentPropertyName !== '') {
    parentPropertyName = parentPropertyName + '.';
  }

  const schemaProperties = Object.getOwnPropertyNames(schema);
  const jsonProperties = Object.getOwnPropertyNames(json);

  for (property of schemaProperties) {
    if (json[property] === undefined) { // check if property exists
      resObj.valid = false;
      messageArr.push(`Missing ${parentPropertyName}${property}\n`);
    } else if (Array.isArray(schema[property])) {
      if (!Array.isArray(json[property])) {
        resObj.valid = false;
        messageArr.push(`${parentPropertyName}${property} is ${typeof json[property]}, expected array\n`);
      }
    } else if (typeof json[property] !== typeof schema[property]) { // check if property is correct type
      resObj.valid = false;
      messageArr.push(`${parentPropertyName}${property} is ${typeof json[property]}, expected ${typeof schema[property]}\n`);
    } else if (typeof schema[property] === 'object') { // check subproperties if property is object
      let innerParentName;
      if (parentPropertyName === '') {
        innerParentName = property;
      } else {
        innerParentName = parentPropertyName + '.' + property;
      }

      const validateInnerRes = validateJsonSchema(json[property], schema[property], innerParentName);

      if (!validateInnerRes.valid) {
        resObj.valid = false;
        messageArr.push(validateInnerRes.message);
      }
    }
  }

  if (jsonProperties.length > schemaProperties.length) {
    const schemaPropsSet = new Set(Object.getOwnPropertyNames(schema));
    for (const property of jsonProperties) {
      if (!schemaPropsSet.has(property)) {
        delete json[property];
      }
    }
  }

  resObj.message = messageArr.join('');
  return resObj;
}

// checks if type is valid (club or student) and if the user exists
async function validateUser({ id, type }) {
  let name;
  switch (type) {
    case "club":
      const clubsCollection = db.collection("clubs");
      const club = await clubsCollection.findOne({ cid: id });
      if (club === null) return {
        valid: false,
        message: "User not found."
      };
      name = club.name;
      break;
    case "student":
      const studentsCollection = db.collection("people");
      const student = await studentsCollection.findOne({ sid: id });
      if (student === null) return {
        valid: false,
        message: "User not found."
      };
      name = student.firstName + " " + student.lastName;
      break;
    default:
      return {
        valid: false,
        message: 'type must be either "student" or "club"'
      };
  }

  return { valid: true, name: name };
}

// get the threads associated with a user
app.get('/api/threads', async (req, res) => {
  try {
    const id = req.query.id;
    const type = req.query.type;

    if (id === undefined) {
      res.status(400).send("Param id required");
      return;
    }

    if (type === undefined) {
      res.status(400).send("Param type required");
      return;
    }

    const userObj = { id: id, type: type };

    const validateUserRes = await validateUser(userObj);
    if (validateUserRes.valid === false) {
      res.status(400).send(validateUserRes.message);
      return;
    }

    const threadsCollection = db.collection("threads");
    const query = {
      $or: [
        {
          "participant1.id": id,
          "participant1.type": type
        },
        {
          "participant2.id": id,
          "participant2.type": type
        }
      ],
    };

    // get all threads
    const threads = [];
    const threadCursor = threadsCollection.find(query);
    for await (const thread of threadCursor) {
      threads.push(thread);
    }

    res.status(200).send(threads);
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
  }
});

// get messages in a thread
app.get('/api/threads/:threadId', async (req, res) => {
  try {
    const threadId = parseInt(req.params.threadId);
    if (isNaN(threadId)) {
      res.status(400).send("Invalid thread id");
      return;
    }

    const threadCollection = db.collection("threads");
    const thread = await threadCollection.findOne({ id: threadId });

    if (thread === null) {
      res.status(400).send("Thread not found");
      return;
    }

    const query = { threadId: threadId };
    const messagesCollection = db.collection("messages");

    // get all messages
    const messages = [];
    const messageCursor = messagesCollection.find(query).sort({ timestamp: 1 });
    for await (const message of messageCursor) {
      messages.push(message);
    }

    res.send(messages);
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
  }
});

// create a new thread, requires each participant's id and user type
app.post('/api/threads', async (req, res) => {
  try {
    const body = req.body;

    const threadRequestSchema = {
      "participant1": {
        "id": "",
        "type": "",
      },
      "participant2": {
        "id": "",
        "type": "",
      },
    };

    const validateRes = validateJsonSchema(body, threadRequestSchema);
    if (!validateRes.valid) {
      res.status(400).send(validateRes.message);
      return;
    }

    // prevent threads with duplicate participants
    if (body.participant1.id === body.participant2.id && body.participant1.type === body.participant2.type) {
      res.status(400).send("Can't create thread with duplicate participants.");
      return;
    }


    const validateParticipant1 = await validateUser(body.participant1);
    if (validateParticipant1.valid === false) {
      res.status(400).send("participant1 invalid: " + validateParticipant1.message);
      return;
    }

    const validateParticipant2 = await validateUser(body.participant2);
    if (validateParticipant2.valid === false) {
      res.status(400).send("participant2 invalid: " + validateParticipant2.message);
      return;
    }

    const threadsCollection = db.collection("threads");

    // check if thread already exists
    const searchRes = await threadsCollection.findOne({
      $or: [
        {
          "participant1.id": body.participant1.id,
          "participant1.type": body.participant1.type,
          "participant2.id": body.participant2.id,
          "participant2.type": body.participant2.type,
        },
        {
          "participant1.id": body.participant2.id,
          "participant1.type": body.participant2.type,
          "participant2.id": body.participant1.id,
          "participant2.type": body.participant1.type,
        },
      ],
    });

    if (searchRes !== null) {
      res.status(409).send({
        message: "Thread already exists.",
        threadId: searchRes.id,
      });
      return;
    }

    // add users' names
    body.participant1.name = validateParticipant1.name;
    body.participant2.name = validateParticipant2.name;

    // get next available thread id
    const highestIdDocument = await threadsCollection.find().sort({ id: -1 }).limit(1).toArray();
    if (highestIdDocument.length > 0) {
      body.id = highestIdDocument[0].id + 1;
    } else {
      body.id = 0;
    }


    // create new thread
    const insertRes = await threadsCollection.insertOne(body);
    if (!insertRes.acknowledged) {
      res.sendStatus(500);
      return;
    }

    res.status(200).send({ threadId: body.id });
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
  }
})

// send a message
app.post('/api/threads/:threadId', async (req, res) => {
  if (req.session) {
    try {
      const body = req.body;
      const threadId = parseInt(req.params.threadId);
  
      if (isNaN(threadId)) {
        res.status(400).send("Invalid thread id");
        return;
      }
  
      const messageRequestSchema = {
        "messageText": "",
        "sender": {
          "id": "",
          "type": ""
        },
        "recipient": {
          "id": "",
          "type": ""
        }
      };
  
  
      const validateRes = validateJsonSchema(body, messageRequestSchema);
      if (validateRes.valid === false) {
        res.status(400).send("Invalid body:\n" + validateRes.message);
        return;
      }

      if (body.sender.id == req.session.sid || req.session.isAdmin) {
        if (body.messageText === "") {
          res.sendStatus(200);
          return;
        }
    
        // check if users exist
        const validateSender = await validateUser(body.sender);
        if (validateSender.valid === false) {
          res.status(400).send("sender invalid: " + validateSender.message);
          return;
        }
    
        const validateRecipient = await validateUser(body.recipient);
        if (validateRecipient.valid === false) {
          res.status(400).send("recipient invalid: " + validateRecipient.message);
          return;
        }
    
        body.sender.name = validateSender.name;
        body.recipient.name = validateRecipient.name;
    
        // check if thread exists
        const threadsCollection = db.collection("threads");
        const thread = await threadsCollection.findOne({
          $or: [
            {
              "participant1.id": body.sender.id,
              "participant1.type": body.sender.type,
              "participant1.name": body.sender.name,
              "participant2.id": body.recipient.id,
              "participant2.type": body.recipient.type,
              "participant2.name": body.recipient.name,
              "id": threadId,
            },
            {
              "participant1.id": body.recipient.id,
              "participant1.type": body.recipient.type,
              "participant1.name": body.recipient.name,
              "participant2.id": body.sender.id,
              "participant2.type": body.sender.type,
              "participant2.name": body.sender.name,
              "id": threadId,
            },
          ]
        });
    
    
        // check if thread exists
        if (thread === null) {
          res.status(400).send("Thread not found.");
          return;
        }
    
    
        // create new message
        const messagesCollection = db.collection("messages");
    
        const message = {
          text: body.messageText,
          timestamp: new Date(),
          senderId: body.sender.id,
          sender: {
            id: body.sender.id,
            type: body.sender.type,
            name: body.sender.name,
          },
          recipient: {
            id: body.recipient.id,
            type: body.recipient.type,
            name: body.recipient.name,
          },
          threadId: thread.id,
        }
    
        const insertMessageRes = await messagesCollection.insertOne(message);
    
        if (insertMessageRes.acknowledged) {
          res.sendStatus(200);
        } else {
          res.status(500).send("Error inserting message");
        }
      } else {
        res.status(401).json({ msg: 'You are unauthorized to make this change!' });

      }
    } catch (e) {
      console.error(e);
      res.sendStatus(500);
    }
  } else {
    res.status(401).json({ msg: 'You are unauthorized to make this change!' });

  }
});

app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, './club-connections/build', 'index.html'));
});

app.get('/ClubAdmin/:cid', async (req, res) => {
  let cidCheck = req.params.cid;
  if (req.session) {
    const club = await db.collection('clubs').findOne({ cid: cidCheck });
    if (req.session.isAdmin || (club && club.officers.includes(req.session.sid))) {
      res.sendFile(path.join(__dirname, './club-connections/build', 'index.html'));
    } else {
      res.redirect('/');
    }
  } else {
    res.redirect('/');
  }
});

app.get('/admin', async (req, res) => {
  if (req.session && req.session.isAdmin) {
    res.sendFile(path.join(__dirname, './club-connections/build', 'index.html'));
  } else {
    res.redirect('/');
  }
});


// Handle other routes by serving the React app
app.get('*', (req, res) => {
  if (req.session) {
    res.sendFile(path.join(__dirname, './club-connections/build', 'index.html'));
  } else {
    res.redirect('/');
  }
});
