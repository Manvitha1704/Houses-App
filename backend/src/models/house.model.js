// backend/src/models/house.model.js
const mongoose = require('mongoose');

const HouseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  location: { type: String, default: '' },
  images: [String],
  sold: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('House', HouseSchema);
