const express = require('express');
const app = express();
require('dotenv').config();
const urlRoutes = require('./routes/url');
const port = process.env.PORT || 8000;
const dbconnection = require('./db.js');
dbconnection();

app.use('/url', urlRoutes);
app.listen(port, () => {
  console.log(`${port} ne aapne kaan khole hai! :)`);
});
