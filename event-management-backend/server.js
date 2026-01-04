const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

// 🔹 Load environment variables
dotenv.config();

// 🔹 Create Express app
const app = express();

// 🔹 Middleware
app.use(cors());
app.use(express.json());

// 🔹 Import Routes
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const profileRoutes = require('./routes/profileRoutes'); // ✅ Step 3 added

// 🔹 Connect to MongoDB
connectDB();

// 🔹 Test route
app.get('/', (req, res) => {
  res.send('Event Management Backend Running 🎉');
});

// 🔹 Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin/events', adminRoutes);
app.use('/api/profile', profileRoutes); // ✅ Step 3 added

// 🔹 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
