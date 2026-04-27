import express from 'express'
import { db } from "./db/db.js"

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World')
});


app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (error, result) => {
    if (error) {
      console.log(error);
      return res.status(500).send(error);
    }

    res.json(result);
  });
});


// CREATE USERS
app.post('/users', (req, res) => {
  const { name } = req.body;

  db.query(
    'INSERT INTO users(name) VALUES(?)',
    [name],
    (error, result) => {
      res.status(201).send({
        id: result.insertId,
        name
      });
    }
  );
});


// UPDATE USERS (FIXED SQL TYPO)
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const { name } = req.body;

  db.query(
    'UPDATE users SET name = ? WHERE id = ?',
    [name, id],
    (error) => {
      res.send({ id, name });
    }
  );
});


// DELETE USERS
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    'DELETE FROM users WHERE id = ?',
    [id],
    (error) => {
      res.send({ message: 'User deleted successfully' });
    }
  );
});


// SERVER
app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});