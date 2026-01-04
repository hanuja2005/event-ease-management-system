const Booking = require('../models/Booking');
const Event = require('../models/Event');
const User = require('../models/User');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const sendBookingEmail = require('../utils/emailService');

// 🔹 Create Booking & Stripe PaymentIntent (Stripe client-side flow)
const createBooking = async (req, res) => {
  try {
    const { eventId, userId, quantity } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const totalPrice = event.price * quantity;

    const booking = await Booking.create({
      event: eventId,
      user: userId,
      quantity,
      totalPrice,
      paymentStatus: 'pending'
    });

    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalPrice * 100,
      currency: 'inr',
      metadata: {
        bookingId: booking._id.toString(),
        eventId,
        userId
      }
    });

    res.status(200).json({
      message: 'Booking created. Payment pending.',
      clientSecret: paymentIntent.client_secret,
      bookingId: booking._id
    });

  } catch (error) {
    console.error("Create Booking Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// 🔹 After Payment is successful — Update status & Send Simple Email
const updatePaymentStatus = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const updatedBooking = await Booking.findByIdAndUpdate(
      bookingId,
      { paymentStatus: "paid" },
      { new: true }
    ).populate("user").populate("event");

    if (!updatedBooking || !updatedBooking.user?.email) {
      return res.status(400).json({ message: "Booking or email not found." });
    }

    // 📨 Send simple email (like your screenshot)
    try{
    await sendBookingEmail(
      updatedBooking.user.email,
      updatedBooking.event.title,
      updatedBooking
    );
  }catch (emailErr){
    console.error("Email error:",emailErr.message)

  }

  
    console.log("✅ Email sent to:", updatedBooking.user.email);
    res.status(200).json({ message: 'Payment confirmed and email sent successfully ✅' });

  } catch (error) {
    console.error("Update Payment Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Stripe Checkout session redirect
const createStripeSession = async (req, res) => {
  try {
    const { eventId, quantity } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'inr',
          product_data: {
            name: event.title,
            description: event.description
          },
          unit_amount: event.price * 100
        },
        quantity
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/events'
    });

    res.status(200).json({ url: session.url });

  } catch (err) {
    console.error("Stripe session error:", err);
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  createBooking,
  updatePaymentStatus,
  createStripeSession
};