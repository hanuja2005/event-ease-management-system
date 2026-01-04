const Event = require('../models/Event');
const Booking = require('../models/Booking');
const mongoose = require('mongoose');

exports.getMySummary = async (req,res) => {
  const organizerId = req.user._id;

  const [events, bkAgg] = await Promise.all([
    Event.countDocuments({ organizer: organizerId }),
    Booking.aggregate([
      { $lookup: { from:'events', localField:'event', foreignField:'_id', as:'ev' } },
      { $unwind: '$ev' },
      { $match: { 'ev.organizer': new mongoose.Types.ObjectId(organizerId) } },
      { $group: { _id: null, bookings: { $sum: 1 }, revenue: { $sum: '$amount' } } }
    ])
  ]);

  res.json({
    events,
    bookings: bkAgg[0]?.bookings || 0,
    revenue: bkAgg[0]?.revenue || 0
  });
};

exports.getMyTrend = async (req,res) => {
  const organizerId = req.user._id;
  const days = Number(req.query.range) || 30;
  const start = new Date(Date.now() - days*24*60*60*1000);

  const trend = await Booking.aggregate([
    { $match: { createdAt: { $gte: start } } },
    { $lookup: { from:'events', localField:'event', foreignField:'_id', as:'ev' } },
    { $unwind: '$ev' },
    { $match: { 'ev.organizer': new mongoose.Types.ObjectId(organizerId) } },
    { $group: {
        _id: { $dateToString: { format:'%Y-%m-%d', date:'$createdAt' } },
        bookings: { $sum: 1 },
        amount: { $sum: '$amount' }
    }},
    { $sort: { _id: 1 } }
  ]);
  res.json(trend);
};

exports.getMyEvents = async (req,res) => {
  const events = await Event.find({ organizer: req.user._id })
    .select('title status date capacity booked image');
  res.json(events);
};
