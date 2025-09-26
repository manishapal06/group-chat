// models/Message.js
const mongoose = require('mongoose');


const messageSchema = new mongoose.Schema({
name: String,
text: String,
room: { type: String, default: 'global' },
ts: { type: Date, default: Date.now }
});


module.exports = mongoose.models.Message || mongoose.model('Message', messageSchema);