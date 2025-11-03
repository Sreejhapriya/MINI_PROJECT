const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const usersFilePath = path.join(__dirname, 'users.json');

app.post('/signup', (req, res) => {
  const { email, password } = req.body;
  let users = [];

  if (fs.existsSync(usersFilePath)) {
    users = JSON.parse(fs.readFileSync(usersFilePath));
  }

  if (users.find(user => user.email === email)) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  users.push({ email, password });
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  res.status(200).json({ message: 'Signup successful' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  let users = [];

  if (fs.existsSync(usersFilePath)) {
    users = JSON.parse(fs.readFileSync(usersFilePath));
  }

  const user = users.find(user => user.email === email && user.password === password);

  if (user) {
    res.status(200).json({ message: 'Login successful' });
  } else {
    res.status(400).json({ message: 'Invalid email or password' });
  }
});

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
