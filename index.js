const express = require('express');
const path = require('path');
const app = express();
const URL = require('./models/url.js');

const staticroute = require('./routes/staticRouters.js');
require('dotenv').config();
const urlRoutes = require('./routes/url');
const port = process.env.PORT || 8000;
const dbConnection = require('./db.js');
dbConnection();

app.set('view engine', 'ejs');
//ejs files kaha hai
app.set('views', path.resolve('./views'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.get('/:shortid', async (req, res) => {
  const entry = await URL.findOneAndUpdate(
    { shortId: req.params.shortid },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { new: true }
  );

  if (!entry) return res.status(404).send('Short URL not found');

  res.redirect(entry.redirectURL);
});

// app.get('/url/test', staticroute);
app.use('/url', urlRoutes);
app.use('/', staticroute);

// app.get('/:shortid', async (req, res) => {
//   const shortid = req.params.shortid;
//   const entry = await URL.findOneAndUpdate(
//     {
//       shortid,
//     },
//     {
//       $push: {
//         visitHistory: {
//           timestamp: Date.now(),
//         },
//       },
//     }
//   );
//   if (!entry) {
//     console.log("url  nai dikh raha");
//     return res.status(404).send('Short URL not found 😢');
//   }
// console.log("url dikhne laga");
//   res.redirect(entry.redirectURL);
// });
app.listen(port, () => {
  console.log(`${port} ne aapne kaan khole hai! :)`);
});
