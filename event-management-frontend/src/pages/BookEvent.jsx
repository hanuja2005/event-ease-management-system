import { useNavigate, useParams } from 'react-router-dom'; import { useState, useEffect } from 'react'; import axios from 'axios'; import { motion } from 'framer-motion';

function BookEvent() { const { eventId } = useParams(); const navigate = useNavigate();

const [selectedEvent, setSelectedEvent] = useState(null); const [quantity, setQuantity] = useState(1); const [loading, setLoading] = useState(true);

const userId = localStorage.getItem("userId");

useEffect(() => { const fetchEvent = async () => { try { const res = await axios.get(`http://localhost:5000/api/events/${eventId}`); setSelectedEvent(res.data); setLoading(false); } catch (err) { console.error("Event fetch failed:", err); setLoading(false); } };

fetchEvent();

}, [eventId]);

const handleBooking = async () => { if (!userId) { alert("Please login to book."); return; }

try {
  const res = await axios.post('http://localhost:5000/api/bookings/create-checkout-session', {
    eventId,
    userId,
    quantity
  });

  localStorage.setItem("lastBooking", JSON.stringify(res.data.booking));
  if (res.data.url) {
    window.location.href = res.data.url;
  } else {
    alert("Failed to redirect to payment page.");
  }
} catch (err) {
  console.error("Stripe Redirect Error:", err);
  alert("Booking failed. Please try again.");
}

};

return ( <div className="p-6 max-w-3xl mx-auto bg-gradient-to-br from-purple-50 to-indigo-100 rounded-xl shadow-2xl mt-10"> {loading ? ( <p className="text-center text-gray-500 animate-pulse">Loading event details...</p> ) : selectedEvent ? ( <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} > <h2 className="text-3xl font-extrabold text-indigo-700 text-center animate-fadeIn"> 🎉 {selectedEvent.title} </h2> <p className="text-md text-gray-700 mb-4 text-center max-w-xl mx-auto"> {selectedEvent.description} </p>

<div className="grid grid-cols-2 gap-6 text-gray-800 mb-6"
>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-lg text-gray-600 mb-2">📍 Location</p>
          <p>{selectedEvent.location}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-lg text-gray-600 mb-2">🕒 Time</p>
          <p>{selectedEvent.time}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-lg text-gray-600 mb-2">📅 Date</p>
          <p>{new Date(selectedEvent.date).toLocaleDateString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-lg text-gray-600 mb-2
          ">💸 Price</p>
          <p>₹{selectedEvent.price}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center space-x-4">
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-20 p-3 border border-gray-300 rounded-xl text-center shadow-sm focus:ring-indigo-300"
        />
        <span className="text-Ig font-medium text-gray-800">
          Total: ₹{quantity * selectedEvent.price}
        </span>
      </div>

      <motion.button
        onClick={handleBooking}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-lg font-semibold rounded-full shadow-md hover:scale-105 hover:shadow-xl transition duration-300"
>

        🚀 Book Now
      </motion.button>
    </motion.div>
  ) : (
    <p className="text-center text-red-600">Event not found.</p>
  )}
</div>

); }

export default BookEvent;