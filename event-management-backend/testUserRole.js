const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

// Replace with your user ID
const userId = "685f774c819c3f2c5338da6c";

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const user = await User.findById(userId);
    console.log("User role:", user.role); // 🔍 Should say: admin / user / organizer
    mongoose.disconnect();
  })
  .catch(err => console.log("Error:", err));
