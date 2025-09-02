const express = require('express');
const app = express();
require('dotenv').config();
const urlRoutes = require('./routes/url');
const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`${port} ne aapne kaan khole hai! :)`);
});
