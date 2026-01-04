const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});

const sendBookingEmail = async (toEmail, eventTitle, bookingDetails) => {
  
  const htmlContent = `
    <div style="font-family: Arial; padding: 20px;">
      <h2 style="color: #4CAF50;">🎉 Booking Confirmed!</h2>
      <p>Hello!</p>
      <p>You have successfully booked tickets for <strong>${eventTitle}</strong>.</p>

      <p><strong>Booking Details:</strong></p>
      <ul>
        <li><strong>Booking ID:</strong> ${bookingDetails._id}</li>
        <li><strong>Tickets:</strong> ${bookingDetails.quantity}</li>
        <li><strong>Total Paid:</strong> ₹${bookingDetails.totalPrice}</li>
      </ul>

      <p>📲 Show this at the event entrance!</p>
      <img src="cid:ticketBanner" width="400" alt="EventEase Ticket Banner" />

      <p style="margin-top: 20px;">Thank you for choosing <strong>EventEase</strong>!</p>
    </div>
  `;

  const mailOptions = {
    from: `EventEase <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: "🎉 Your Booking Confirmation!",
    html: htmlContent,
    attachments: [
      {
        filename: "ticket-banner.png",
        path: path.join(__dirname, "../public/images/ticket-banner.jpg"),
        cid: "ticketBanner" // same as src in img tag
      }
    ]
  };

  console.log("📩 Sending email to:", toEmail);
  await transporter.sendMail(mailOptions);
  console.log("✅ Email with ticket banner sent!");
};

module.exports = sendBookingEmail;