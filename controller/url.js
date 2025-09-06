//short id -> package

const { nanoid } = require('nanoid');
const URL = require('../models/url.js');

async function handleGenerateNewShortUrl(req, res) {
  //user send url
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: 'url is required' });

  const shortID = nanoid(8);

  //creating and storing it in the
  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    visitHistory: [],
  });
  return res.render('home.ejs', {
    id: shortID,
  });
  //res.json({ id: shortID });
}

module.exports = {
  handleGenerateNewShortUrl,
};
