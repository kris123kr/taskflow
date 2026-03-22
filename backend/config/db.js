/**
 * config/db.js
 * MongoDB connection using Mongoose
 */
var mongoose = require('mongoose');

var connectDB = async function() {
  try {
    var conn = await mongoose.connect(process.env.MONGO_URI);
    console.log('✅  MongoDB connected → ' + conn.connection.host);
  } catch (err) {
    console.error('❌  MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', function() {
  console.log('⚠️   MongoDB disconnected');
});

module.exports = connectDB;
