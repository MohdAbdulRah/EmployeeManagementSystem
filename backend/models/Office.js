// Simple model – only one office record
const mongoose = require('mongoose');

const officeSchema = new mongoose.Schema({
  name: { type: String, default: "Main Office" },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
});

module.exports = mongoose.model('Office', officeSchema);