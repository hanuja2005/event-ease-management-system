const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const User = require('../models/User');

// 🔹 GET /api/users/:userId/events
router.get("/:userId/events", async (req, res) => {
  try {
    const { userId } = req.params;

    // ✅ Fetch bookings with event populated
    const bookings = await Booking.find({ user: userId }).populate("event");

    if (!bookings.length) {
      return res.status(404).json({ message: "No events found for this user." });
    }

    const currentDate = new Date();

    const upcomingEvents = [];
    const pastEvents = [];

    // 🔍 Classify based on event date
    bookings.forEach(booking => {
      const eventDate = new Date(booking.event.date);
      if (eventDate > currentDate) {
        upcomingEvents.push(booking.event);
      } else {
        pastEvents.push(booking.event);
      }
    });

    res.status(200).json({
      upcoming: upcomingEvents,
      past: pastEvents
    });

  } catch (err) {
    console.error("❌ Error fetching user events:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// POST /api/users
router.post('/', async (req, res) => {
  const { name, email, phone, firebaseUid } = req.body;

  try {
    const userExists = await User.findOne({ firebaseUid });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({ name, email, phone, firebaseUid });
    await newUser.save();

    res.status(201).json({ message: 'User saved successfully ✅' });
  } catch (error) {
    console.error("❌ Error saving user:", error.message);
    res.status(500).json({ message: 'Error saving user ❌', error: error.message });
  }
});
// PUT /api/users/:firebaseUid - update user profile
router.put('/:firebaseUid', async (req, res) => {
  try {
    const { firebaseUid } = req.params;
    const { name, phone } = req.body;

    const user = await User.findOneAndUpdate(
      { firebaseUid },
      { name, phone },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    res.json({ message: "Profile updated ✅", user });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
module.exports = router;