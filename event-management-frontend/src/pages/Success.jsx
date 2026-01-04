import { useLocation, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect } from 'react';
import axios from 'axios';

function Success() {
  const location = useLocation();
  let booking=location.state?.booking;
  


  // ✅ Confirm payment when success page loads
  useEffect(() => {
    const confirmPayment = async () => {
      if (booking?._id) {
        try {
          await axios.post('http://localhost:5000/api/bookings/confirm', {
            bookingId: booking._id,
          });
          console.log('✅ Payment status updated and email sent');
        } catch (err) {
          console.error('❌ Payment confirmation failed:', err);
        }
      }
    };

    confirmPayment();
  }, [booking]);

  // ✅ Prepare QR content
  const qrData = booking
    ? JSON.stringify({
        bookingId: booking._id,
        event: booking.event?.title || booking.event,
        user: booking.user,
        quantity: booking.quantity,
        total: booking.totalPrice,
      })
    : '';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-white p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-4">🎉 Payment Successful!</h1>
      <p className="text-lg text-gray-700 mb-6 text-center">
        Your booking has been confirmed. Please check your email for the QR ticket or show this QR at the event entrance.
      </p>

      {/* ✅ Show QR only if booking exists */}
      {booking ? (
        <div className="bg-white shadow-lg rounded-xl p-6 text-center max-w-sm w-full">
          <QRCodeSVG
            value={qrData}
            size={200}
            fgColor="#000000"
            bgColor="#ffffff"
            level="H"
            includeMargin={true}
          />
          <div className="mt-4 text-sm text-gray-700 space-y-1">
            <p><strong>Booking ID:</strong> {booking._id}</p>
            <p><strong>Event:</strong> {booking.event?.title || booking.event}</p>
            <p><strong>Quantity:</strong> {booking.quantity}</p>
            <p><strong>Total:</strong> ₹{booking.totalPrice}</p>
          </div>
        </div>
      ) : (
        <p className="text-blue-600 font-semibold">✅ Please check your email for booking confirmation and QR code.</p>
      )}

      {/* ✅ Back Button */}
      <Link
        to="/events"
        className="mt-6 inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded shadow"
      >
        🎫 Back to Events
      </Link>
    </div>
  );
}

export default Success;