const mongoose = require('mongoose');
dotenv.config();
const dburl = env.process.mongoURL;

const dbConnection = async () => {
  try {
    await mongoose.connect(dburl);
    console.log('✅ DB Connected Successfully!');
  } catch (err) {
    console.log('❌ DB Connection Failed:', err.message);
  }
};
module.exports = dbConnection;
