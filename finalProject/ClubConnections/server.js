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

// read data file into global data object
function readDataFile() {
  data = require('./data.json');
}

// overwrite data file with contents of global data object
async function writeDataFile() {
  let success = true;
  await fs.writeFile('./data.json', JSON.stringify(data), (err) => {
    if (err) {
      success = false;
    }
  });
  return success;
}

// used to validate JSON object [json] against a reference JSON object [schema], 
// checking if the JSON object contains the same properties as the schema, and 
// their types match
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

  for (property of Object.getOwnPropertyNames(schema)) {
    if (json[property] === undefined) { // check if property exists
      resObj.valid = false;
      messageArr.push(`Missing ${parentPropertyName}${property}\n`);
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

  resObj.message = messageArr.join('');
  return resObj;
}

const studentSchema = {
  "firstName": "",
  "lastName": "",
  "email": "",
  "password": "",
  "clubs": [],
  "posts": [],
  "announcements": [],
  "test": {
    "something": ""
  }
};

let data = require('./data.json');

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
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
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(500).json({'error' : '500'});
  }
});

app.get('/api/announcements', (req, res) => {
  if (data['announcements']) {
    try {
      res.json(data['announcements']);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(500).json({'error' : '500'});
  }
});

app.get('/api/clubs', (req, res) => {
  if (data['clubs']) {
    try {
      res.json(data['clubs']);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(500).json({'error' : '500'});
  }
});

app.get('/api/students', (req, res) => {
  if (data['students']) {
    try {
      res.json(data['students']);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(500).json({'error' : '500'});
  }
});

app.get('/api/:id', (req, res) => {
  res.status(404).json({'error' : '404'});
});

// Get API Requests Specified Id
app.get('/api/posts/:id', (req, res) => {
  if (data['posts'][`${req.params.id}`]) {
    try {
      res.json(data['posts'][`${req.params.id}`]);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(500).json({'error' : '500'});
  }
});

app.get('/api/announcements/:id', (req, res) => {
  console.log(req.params.id)
  if (data['announcements'][`${req.params.id}`]) {
    try {
      res.json(data['announcements'][`${req.params.id}`]);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(404).json({'error' : '404'});
  }
});

app.get('/api/clubs/:id', (req, res) => {
  let id = decodeURIComponent(req.params.id);
  console.log(id);
  if (data['clubs'][`${id}`]) {
    try {
      res.json(data['clubs'][`${id}`]);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(404).json({'error' : '404'});
  }
});

app.get('/api/students/:id', (req, res) => {
  if (data['students'][`${req.params.id}`]) {
    try {
      res.json(data['students'][`${req.params.id}`]);
    } catch {
      res.status(500).json({'error' : '500'});
    }
  } else {
    res.status(404).json({'error' : '404'});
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

// Handle other routes by serving the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, './club-connections/build', 'index.html'));
});