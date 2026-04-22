const express = require('express');
const mongoose = require('mongoose');
const app = express();

mongoose.connect('mongodb://db:27017/myapp')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

app.get('/', (req, res) => {
  res.send('<h1>Backend is running and connected to DB!</h1>');
});

app.listen(3000, () => console.log('Server ready on port 3000'));