// config/mongo.js
const mongoose = require('mongoose');


module.exports = async function connectMongo() {
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chat_app';
try {
await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
console.log('MongoDB connected');
} catch (err) {
console.warn('MongoDB connection failed', err);
}
};