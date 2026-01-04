const Event = require("../models/Event");
const User = require("../models/User");
const Booking = require('../models/Booking');

// 🔹 GET all events (for admin dashboard)
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("organizer", "name email");
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
};

// 🔹 PATCH approve or reject event
exports.updateEventStatus = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const event = await Event.findByIdAndUpdate(
      eventId,
      { status },
      { new: true }
    );

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: `Event ${status} successfully`, event });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

// 🔹 Dashboard stats
exports.getSummary = async (req, res) => {
  const [users, events, bookings, revenueAgg] = await Promise.all([
    User.countDocuments(),
    Event.countDocuments(),
    Booking.countDocuments(),
    Booking.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }])
  ]);
  res.json({
    users, events, bookings,
    revenue: revenueAgg[0]?.total || 0
  });
};

exports.getBookingsTrend = async (req, res) => {
  const days = Number(req.query.range) || 30;
  const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const data = await Booking.aggregate([
    { $match: { createdAt: { $gte: start } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        bookings: { $sum: 1 },
        amount: { $sum: '$amount' }
      }
    },
    { $sort: { _id: 1 } }
  ]);
  res.json(data);
};

exports.getEventsByStatus = async (req, res) => {
  const stats = await Event.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $project: { status: '$_id', count: 1, _id: 0 } }
  ]);
  res.json(stats);
};

exports.getTopEvents = async (req, res) => {
  const top = await Booking.aggregate([
    { $group: { _id: '$event', count: { $sum: 1 }, revenue: { $sum: '$amount' } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
    { $lookup: { from: 'events', localField: '_id', foreignField: '_id', as: 'event' } },
    { $unwind: '$event' },
    {
      $project: {
        eventId: '$event._id',
        title: '$event.title',
        count: 1,
        revenue: 1,
        _id: 0
      }
    }
  ]);
  res.json(top);
};
