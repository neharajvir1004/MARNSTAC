const express = require('express');
const App = express();
const port = 3000;

App.use(express.static('Public'))

App.get('/', (req, res) => {
  res.send('Hello World!');
});

App.get('/homepage', (req, res) => {
  res.sendFile(__dirname + '/Home.html');
});

App.get('/aboutpage', (req, res) => {
  res.sendFile(__dirname + '/About.html')
});

App.get('/contactpage', (req, res) => {
    res.sendFile(__dirname + '/Contact.html')
});

App.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

