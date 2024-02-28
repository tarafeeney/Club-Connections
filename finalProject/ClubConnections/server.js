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

app.use(cors());
app.use('/', express.static(path.join(__dirname, 'quiz-1/build')));
app.use(bodyParser.json());
app.use('./weatherIcons', express.static('path/to/weatherIcons'));


const data = require('./data.json');


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
