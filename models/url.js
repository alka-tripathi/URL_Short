const mongoose = require('mongoose');

const UrlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    redirectURL: {
      type: String,
      required: true,
    },
    visitHistory: [
      {
        timestamp: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
); // this will add createdAt & updatedAt automatically

const URL = mongoose.model('URL', UrlSchema);

module.exports = URL;
