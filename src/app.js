import express from 'express';
import userRoutes from './routes/UserRoute.js';

const app = express();
app.use(express.json());

// Home
app.get('/', (req, res) => {
  res.send('Hello World');
});


app.use('/api', userRoutes);

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});