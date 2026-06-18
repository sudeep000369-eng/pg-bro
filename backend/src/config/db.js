const mongoose = require('mongoose');

const connectDB = async (retries = 5) => {
  for (let i = 1; i <= retries; i++) {
    try {
      const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      });
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.error(`❌ MongoDB attempt ${i}/${retries} failed: ${error.message}`);
      if (i < retries) {
        console.log(`⏳ Retrying in 5 seconds...`);
        await new Promise(r => setTimeout(r, 5000));
      } else {
        console.error('❌ Could not connect to MongoDB after all retries. Server will continue without DB.');
      }
    }
  }
};

module.exports = connectDB;
