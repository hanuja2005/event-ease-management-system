const express = require("express");
const router = express.Router();
const { saveProfile } = require("../controllers/profileController");

// POST /api/profile
router.post("/", saveProfile);

module.exports = router;
