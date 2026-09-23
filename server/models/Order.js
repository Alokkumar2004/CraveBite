// server/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
      name: String,
      quantity: Number,
      price: Number,
      image: String
    }
  ],
  totalAmount: { type: Number, required: true },
  deliveryDetails: {
    roadName: { type: String, required: true },
    area: { type: String, required: true },
    landmark: String,
    district: { type: String, required: true },
    pincode: { type: String, required: true },
    mobileNumber: { type: String, required: true }
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Preparing' 
  },
  // Added: Permanent rating field to persist user feedback across page refreshes
  rating: { 
    type: Number, 
    default: 0 
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);