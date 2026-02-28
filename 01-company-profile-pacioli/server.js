import express from 'express';
import mysql from 'mysql';

// DB Mysql
const connectDB = mysql.createConnection({
  host: 'localhost',
  user: 'secret',
  password: 'secret',
  database: 'p0mp',
});

connectDB.connect((err) => {
  if (err) throw err;
  console.log('MySQL connected successfully!');
});

// Express
const app = express();
const PORT = 4000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// REGISTER
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  const queryDB = 'INSERT INTO users (username, password) VALUES (?, ?)';

  connectDB.query(queryDB, [username, password], (err, result) => {
    if (err) throw err;

    res.send(`
        <script>
          alert('Registration successful!');
          window.location.href = '/login.html';
        </script>
      `);
  });
});

// LOGIN
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const queryDB = 'SELECT * FROM users WHERE username=? AND password=?';

  connectDB.query(queryDB, [username, password], (err, result) => {
    if (err) throw err;

    if (result.length > 0) {
      res.send(`
        <script>
          alert('Login successful!');
          window.location.href = '/index.html';
        </script>
      `);
    } else {
      res.send(`Invalid credentials!`);
    }
  });
});

// CONTACT US
app.post('/contact', (req, res) => {
  const { fullname, email, message } = req.body;

  const queryDB =
    'INSERT INTO contacts (fullname, email, message) VALUES (?, ?, ?)';

  connectDB.query(queryDB, [fullname, email, message], (err, result) => {
    if (err) throw err;

    res.send(`
        <script>
          alert('Message sent!');
          window.location.href = '/contact.html';
        </script>
      `);
  });
});

// Set up node
// ----------------------------------
// // npm init -y
// npm i express; npm i mysql
// npm i nodemon
// package.json => scripts dev nodemon server.js

// Start dev server
// ----------------------------------
// // npm run dev

// Set up DDL
// ----------------------------------
// // mysql -u root -p
// CREATE DATABASE p0mp
// SHOW DATABASES
// USE p0mp

// Set up DML
// ----------------------------------
// CREATE TABLE IF NOT EXISTS users (
//   id INT AUTO_INCREMENT,
//   username VARCHAR(225) NOT NULL,
//   password VARCHAR(225) NOT NULL,
//   PRIMARY KEY (id)
// );

// CREATE TABLE IF NOT EXISTS contacts (
//   id INT AUTO_INCREMENT,
//   fullname VARCHAR(225) NOT NULL,
//   email VARCHAR(225) NOT NULL,
//   message VARCHAR(225) NOT NULL,
//   PRIMARY KEY (id)
// );
