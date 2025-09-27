require('dotenv').config();
const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World! This is the basic Node.js service.' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});