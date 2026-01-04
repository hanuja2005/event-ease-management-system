const Review = require("../models/Review");
const Event = require("../models/Event");
const User = require("../models/User");

// 🔹 POST /api/reviews - Add a review for an event
const addReview = async (req, res) => {
  try {
    const { eventId, userId, rating, comment } = req.body;

    // Validate Event
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Validate User
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Optional: Check if user already reviewed the event
    const existingReview = await Review.findOne({ event: eventId, user: userId });
    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this event" });
    }

    // Create Review
    const newReview = await Review.create({
      event: eventId,
      user: userId,
      rating,
      comment
    });

    res.status(201).json({
      message: "Review submitted successfully",
      review: newReview
    });

  } catch (error) {
    console.error("Add Review Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { addReview };

// 🔹 GET /api/reviews/:eventId - Get all reviews for an event
const getReviewsByEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    const reviews = await Review.find({ event: eventId })
      .populate("user", "name") // Only show user's name
      .sort({ createdAt: -1 }); // Recent first

    res.status(200).json(reviews);
  } catch (error) {
    console.error("Get Reviews Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = {
  addReview,
  getReviewsByEvent
};
