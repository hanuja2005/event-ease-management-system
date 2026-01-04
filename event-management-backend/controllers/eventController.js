const Event = require('../models/Event');

// 🔹 Create Event
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      time,
      location,
      price,
      capacity,
      category,
      organizer
    } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      time,
      location,
      price,
      capacity,
      category,
      status: "approved", // Default status
      organizer
    });

    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔍 Get All Events with Filters
const getAllEvents = async (req, res) => {
  try {
    const { search, category, location, date } = req.query;

    const query = { status: 'approved' };

    if (search) {
      query.title = { $regex: search, $options: 'i' }; // Case-insensitive search
    }

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (date) {
      query.date = date;
    }

    const events = await Event.find(query);
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Get Single Event by ID
const getSingleEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Update Event
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedEvent = await Event.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({ message: 'Event updated', updatedEvent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Delete Event
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    await Event.findByIdAndDelete(id);
    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
};