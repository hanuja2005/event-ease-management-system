const express = require('express');
const router = express.Router();
const {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

// 🔹 Create Event (POST)
router.post('/', createEvent);

// 🔹 Get All Events (GET)
router.get('/', getAllEvents);

// 🔹 Get Single Event (GET)
router.get('/:id', getSingleEvent);

// 🔹 Update Event (PUT)
router.put('/:id', updateEvent);

// 🔹 Delete Event (DELETE)
router.delete('/:id', deleteEvent);
router.get('/', async (req, res) => {
  const filters = { isApproved: true }; // 🔐 only approved events shown

  if (req.query.category) filters.category = req.query.category;
  if (req.query.search) filters.title = new RegExp(req.query.search, 'i');
  if (req.query.location) filters.location = new RegExp(req.query.location, 'i');
  if (req.query.date) filters.date = new Date(req.query.date);

  const events = await Event.find(filters);
  res.json(events);
});

module.exports = router;
