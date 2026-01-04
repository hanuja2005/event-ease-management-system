const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  // 🔹 Event Cover Image
  image: {
    type: String, // Ex: "https://cdn.example.com/musicfest.jpg"
    required: false,
    trim: true
  },

  // 🔹 Event Discount (if any)
  discount: {
    type: Number,
    default: 0, // Ex: 20 (meaning 20% off)
    min: 0,
    max: 100
  },

  // 🔹 Event Title
  title: {
    type: String,
    required: true,
    trim: true
  },

  // 🔹 Approval Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },

  // 🔹 Description
  description: {
    type: String,
    trim: true
  },

  // 🔹 Date & Time
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    trim: true
  },

  // 🔹 Location & Category
  location: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    trim: true
  },

  // 🔹 Price & Free Indicator
  price: {
    type: Number,
    default: 0
  },
  isFree: {
    type: Boolean,
    default: false
  },

  // 🔹 Capacity of attendees
  capacity: {
    type: Number,
    required: false
  },
  // models/Event.js
isApproved: {
  type: Boolean,
  default: false,
},

  // 🔹 Organizer Reference
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }

}, { timestamps: true }); // ✅ auto adds createdAt & updatedAt

module.exports = mongoose.model('Event', eventSchema);
