const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser= require('body-parser')
const urlencodedParser = bodyParser.urlencoded({ extended: false })
const fs = require('fs');
const fetch = require('node-fetch');
// const https = require('https');
const moment = require('moment');

const app = express();
const port = 3000;

// Prepares data and sends it to user.
app.use(cors());
app.use('/', express.static(path.join(__dirname, './club-connections/build')));
app.use(bodyParser.json());
app.set('view engine', 'ejs');


const data = require('./data.json');


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});


// Get Page Requests Bulk
app.get('/posts', (req, res) => {
  if (data['posts']) {
    try {
      res.render('posts', data['posts']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/announcments', (req, res) => {
  if (data['announcments']) {
    try {
      res.render('announcments', data['announcments']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/clubs', (req, res) => {
  if (data['clubs']) {
    try {
      res.render('clubs', data['clubs']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/students', (req, res) => {
  if (data['students']) {
    try {
      res.render('students', data['students']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/:endpoint', (req, res) => {
    try {
      res.status(404).render('404', {'endpoint': `${req.params.endpoint}`});
    } catch {
      res.status(404).send('<h1>404! Error, Missing 404 React Page.</h1>');
    }
});

// Get API Requests Specified Id
app.get('/posts/:id', (req, res) => {
  if (data['posts'[`${req.params.id}`]]) {
    try {
      res.render('postsSpecific', data['posts'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});

app.get('/announcments/:id', (req, res) => {
  if (data['announcments'[`${req.params.id}`]]) {
    try {
      res.render('announcmentsSpecific', data['announcments'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    try {
      res.status(404).render('404', {'id' : `${req.params.id}`});
    } catch {
      res.status(500).render('500');
    }
  }
});

app.get('/clubs/:id', (req, res) => {
  if (data['clubs'[`${req.params.id}`]]) {
    try {
      res.render('clubsSpecific', data['clubs'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});

app.get('/students/:id', (req, res) => {
  if (data['students'[`${req.params.id}`]]) {
    try {
      res.render('studentsSpecific', data['students'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});



// Get API Requests Bulk
app.get('/api/posts', (req, res) => {
  if (data['posts']) {
    try {
      res.json(data['posts']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/api/announcments', (req, res) => {
  if (data['announcments']) {
    try {
      res.json(data['announcments']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/api/clubs', (req, res) => {
  if (data['clubs']) {
    try {
      res.json(data['clubs']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/api/students', (req, res) => {
  if (data['students']) {
    try {
      res.json(data['students']);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/api/:id', (req, res) => {
  res.status(404).render('404', {'id': `${req.params.id}`});
});

// Get API Requests Specified Id
app.get('/api/posts/:id', (req, res) => {
  if (data['posts'[`${req.params.id}`]]) {
    try {
      res.json(data['posts'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(500).render('500');
  }
});

app.get('/api/announcments/:id', (req, res) => {
  if (data['announcments'[`${req.params.id}`]]) {
    try {
      res.json(data['announcments'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});

app.get('/api/clubs/:id', (req, res) => {
  if (data['clubs'[`${req.params.id}`]]) {
    try {
      res.json(data['clubs'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});

app.get('/api/students/:id', (req, res) => {
  if (data['students'[`${req.params.id}`]]) {
    try {
      res.json(data['students'][`${req.params.id}`]);
    } catch {
      res.status(500).render('500');
    }
  } else {
    res.status(404).render('404', {'id' : `${req.params.id}`});
  }
});

app.get('/api/:endpoint/:id', (req, res) => {
  res.status(404).render('404', {'id': `${req.params.endpoint}/${req.params.id}`});
});