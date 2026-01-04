const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking'); // ✅ Add missing import

const {
  createBooking,
  updatePaymentStatus,
  createStripeSession,
} = require('../controllers/bookingController');

// 🔹 Routes
router.post('/', createBooking);
router.post('/confirm', updatePaymentStatus);
router.post('/create-checkout-session', createStripeSession);

// 🔹 Get booking by ID (optional use)
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('event').populate('user');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    console.error("Error fetching booking:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔹 RSVP Confirmation Route
router.get('/rsvp/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { rsvpConfirmed: true },
      { new: true }
    );

    if (!booking) {
      return res.status(404).send('Booking not found.');
    }

    res.send(`
      <html>
        <head><title>RSVP Confirmed</title></head>
        <body style="font-family: Arial; text-align: center; padding: 40px;">
          <h2>✅ RSVP Confirmed for your ticket!</h2>
          <p>See you at the event! 🎉</p>
        </body>
      </html>
    `);
  } catch (err) {
    console.error("RSVP error:", err);
    res.status(500).send("Something went wrong.");
  }
});

module.exports = router;