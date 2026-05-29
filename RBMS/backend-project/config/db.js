const mongoose = require('mongoose');

module.exports = async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { autoIndex: true });
    console.log('MongoDB connected:', mongoose.connection.name);
  } catch (err) {
    console.error('Mongo connection error:', err.message);
    process.exit(1);
  }
};
