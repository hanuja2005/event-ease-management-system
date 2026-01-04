const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true, // 🔥 good practice
    trim: true       // remove accidental spaces
  },
  name: { type: String, required: true }, // better to require
  firebaseUid: {
    type: String,
    required: true,  // if you always use Firebase auth
    unique: true
  },
  role: { 
    type: String, 
    enum:['user','organizer','admin'], 
    default: 'user' 
  },
  phone: { 
    type: String, 
    required: true 
  }
}, { timestamps:true }); // 🔥 adds createdAt & updatedAt automatically

module.exports = mongoose.model('User', userSchema);
