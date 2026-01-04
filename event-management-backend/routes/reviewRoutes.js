const express = require("express");
const router = express.Router();

const {
  addReview,
  getReviewsByEvent
} = require("../controllers/reviewController");

// 🔹 Add Review
router.post("/", addReview);

// 🔹 Get All Reviews for an Event
router.get("/:eventId", getReviewsByEvent);

module.exports = router;
