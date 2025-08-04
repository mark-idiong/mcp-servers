const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! This is your mcp-servers project running on Express.');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
