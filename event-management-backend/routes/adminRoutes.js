// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const User = require('../models/User');
const { protect, restrictTo } = require('../utils/auth');
const ctrl = require('../controllers/adminController');

// Admin Dashboard Routes
router.get('/summary', protect, restrictTo('admin'), ctrl.getSummary);
router.get('/bookings-trend', protect, restrictTo('admin'), ctrl.getBookingsTrend);
router.get('/events-status', protect, restrictTo('admin'), ctrl.getEventsByStatus);
router.get('/top-events', protect, restrictTo('admin'), ctrl.getTopEvents);

// Get all unapproved events
router.get('/unapproved', protect, restrictTo('admin'), async (req, res) => {
  try {
    const events = await Event.find({ isApproved: false })
      .populate('createdBy', 'email');
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Server error ❌', error: err.message });
  }
});

// Approve an event
router.patch('/:id/approve', protect, restrictTo('admin'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found ❌' });

    if (event.isApproved) {
      return res.status(400).json({ message: 'Event already approved ⚠️' });
    }

    event.isApproved = true;
    await event.save();

    res.json({ message: 'Event approved ✅', event });
  } catch (err) {
    res.status(500).json({ message: 'Server error ❌', error: err.message });
  }
});

// Analytics: ticket sales
router.get('/analytics', protect, restrictTo('admin'), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('event')
      .populate('user');

    const totalRevenue = bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0);

    const eventSales = {};
    bookings.forEach(b => {
      if (b.event) { // safeguard in case event is deleted
        const eventTitle = b.event.title;
        if (!eventSales[eventTitle]) eventSales[eventTitle] = 0;
        eventSales[eventTitle] += b.quantity;
      }
    });

    res.json({
      totalRevenue,
      totalBookings: bookings.length,
      eventSales
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error ❌', error: err.message });
  }
});

module.exports = router;
