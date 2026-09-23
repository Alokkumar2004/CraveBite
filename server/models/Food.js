// server/models/Food.js
const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true, lowercase: true }, // 'veg', 'non-veg', 'pizza', 'burger'
  price: { type: Number, required: true },
  image: { type: String, required: true },
  rating: { type: Number, default: 4.5 },
  prepTimeMinutes: { type: Number, default: 20 },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Food', foodSchema);