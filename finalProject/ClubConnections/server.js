const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser')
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


let data = require('./data.json');


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});


// Get Requests Bulk
app.get('/posts', (req, res) => {
  if (data['posts']) {
    res.render('posts', data['posts']);
  } else {
    res.status(500).render('500');
  }
});

app.get('/announcments', (req, res) => {
  if (data['announcments']) {
    res.render('announcments', data['announcments']);
  } else {
    res.status(500).render('500');
  }
});

app.get('/clubs', (req, res) => {
  if (data['clubs']) {
    res.render('clubs', data['clubs']);
  } else {
    res.status(500).render('500');
  }
});

app.get('/students', (req, res) => {
  if (data['students']) {
    res.render('students', data['students']);
  } else {
    res.status(500).render('500');
  }
});

app.get('/:id', (req, res) => {
  res.status(404).render('404', { 'id': `${id}` });
});

// Get Requests Specified Id
app.get('/posts/:id', (req, res) => {
  if (data['posts'[`${id}`]]) {
    res.render('postsSpecific', data['posts'][`${id}`]);
  } else {
    res.status(500).render('500');
  }
});

app.get('/announcments/:id', (req, res) => {
  if (data['announcments'[`${id}`]]) {
    res.render('announcmentsSpecific', data['announcments'][`${id}`]);
  } else {
    res.status(404).render('404', { 'id': `${id}` });
  }
});

app.get('/clubs/:id', (req, res) => {
  if (data['clubs'[`${id}`]]) {
    res.render('clubsSpecific', data['clubs'][`${id}`]);
  } else {
    res.status(404).render('404', { 'id': `${id}` });
  }
});

app.get('/students/:id', (req, res) => {
  if (data['students'[`${id}`]]) {
    res.render('studentsSpecific', data['students'][`${id}`]);
  } else {
    res.status(404).render('404', { 'id': `${id}` });
  }
});

app.delete('/students/:id', async (req, res) => {
  readDataFile();
  const id = req.params.id;
  if (data['students'][id] !== undefined) {
    delete data['students'][id];
    if (await writeDataFile()) {
      res.sendStatus(200);
      return;
    }
  }

  res.status(404).send('Student not found');
});

function readDataFile() {
  data = require('./data.json');
}

async function writeDataFile() {
  let success = true;
  await fs.writeFile('./data.json', JSON.stringify(data), (err) => {
    if (err) {
      success = false;
    }
  });
  return success;
}