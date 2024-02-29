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


const data = require('./data.json');


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});


// Get Requests Bulk
app.get('/posts', (req, res) => {
  if (data['posts']) {
    res.json(data.posts);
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
  res.status(404).render('404', {'id': `${id}`});
});

// Get Requests Specified Id
app.get('/posts/:postId', (req, res) => {
    const { postId } = req.params;
    const post = data.posts[postId];
    if (post) {
        res.json({post});
    } else {
        res.status(404).send('Post not found');
    }
});

app.post('/posts', (req, res) => {
    const { postId, ...postDetails } = req.body; 

    fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading data file.');
        }

        const fileData = JSON.parse(data);

        if (fileData.posts[postId]) {
            return res.status(409).send('A post with the given ID already exists.');
        }

        fileData.posts[postId] = postDetails;

        fs.writeFile(path.join(__dirname, 'data.json'), JSON.stringify(fileData, null, 2), 'utf8', err => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing data file.');
            }
            res.status(201).send({ message: 'Post added successfully', postId });
        });
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/announcments/:id', (req, res) => {
  if (data['announcments'[`${id}`]]) {
    res.render('announcmentsSpecific', data['announcments'][`${id}`]);
  } else {
    res.status(404).render('404', {'id' : `${id}`});
  }
});

app.get('/clubs/:id', (req, res) => {
  if (data['clubs'[`${id}`]]) {
    res.render('clubsSpecific', data['clubs'][`${id}`]);
  } else {
    res.status(404).render('404', {'id' : `${id}`});
  }
});

app.get('/students/:id', (req, res) => {
  if (data['students'[`${id}`]]) {
    res.render('studentsSpecific', data['students'][`${id}`]);
  } else {
    res.status(404).render('404', {'id' : `${id}`});
  }
});
