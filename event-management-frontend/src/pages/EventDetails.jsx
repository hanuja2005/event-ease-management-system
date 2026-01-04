import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        console.error("Error loading event", err);
      }
    };
    fetchEvent();
  }, [id]);

  if (!event) return <p className="text-center mt-10">Loading event...</p>;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-200 via-indigo-100 to-white animate-gradient-x p-6 max-w-7xl mx-auto">
      {/* Image */}
      <div className="rounded-lg overflow-hidden mb-6 shadow-lg">
        <img
          src={event.image || "https://via.placeholder.com/800x400?text=No+Image"}
          alt={event.title}
          className="w-full h-52 object-cover rounded-t-3xl transition-transform duration-300 hover:scale-105"

        />
      </div>

      {/* Title + Description */}
      <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text mb-2 drop-shadow-md">
  {event.title}
</h2>
      <p className="text-lg mb-4">{event.description}</p>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <p><strong>📍 Location:</strong> {event.location}</p>
          <p><strong>📅 Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
          <p><strong>⏰ Time:</strong> {event.time || "N/A"}</p>
        </div>
        <div>
          <p><strong>💺 Available Seats:</strong> {event.capacity}</p>
          <p><strong>💸 Price:</strong> ₹{event.price}</p>
          {event.discount > 0 && (
            <p className="text-green-600 font-semibold">
              🎉 Discount: {event.discount}% OFF
            </p>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          onClick={() => navigate(`/book/${event._id}`)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg text-lg shadow-lg transition"
        >
          🎟 Book Ticket
        </button>
      </div>
    </div>
  );
}

export default EventDetails;
