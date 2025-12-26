const express = require('express');
const data = require('./db.json');

const app = express();
const port = 3001;

app.get('/trains', (req, res) => {
  res.json(data.trains);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
