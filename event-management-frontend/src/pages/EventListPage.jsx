import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import axios from 'axios';

function Events() { const [events, setEvents] = useState([]); const [search, setSearch] = useState(''); const [category, setCategory] = useState(''); const [location, setLocation] = useState(''); const [date, setDate] = useState('');

const fetchEvents = async () => { try { const query = new URLSearchParams(); if (search) query.append('search', search); if (category) query.append('category', category); if (location) query.append('location', location); if (date) query.append('date', date);

const res = await axios.get(`http://localhost:5000/api/events?${query.toString()}`);
  setEvents(res.data);
} catch (err) {
  console.error('Error fetching events:', err);
}

};

useEffect(() => { fetchEvents(); }, []);

const handleFilter = (e) => { e.preventDefault(); fetchEvents(); };

return ( <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-100 p-6 max-w-7xl mx-auto"> <h1 className="text-4xl font-bold mb-10 text-center text-indigo-800">🎊 Discover Exciting Events</h1>

{/* Filter Inputs */}
  <form onSubmit={handleFilter} className="grid sm:grid-cols-5 gap-4 mb-12">
    <input
      type="text"
      placeholder="🔍 Search title"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="p-3 border border-gray-300 rounded-lg"
    />
    <input
      type="text"
      placeholder="📍 Location"
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      className="p-3 border border-gray-300 rounded-lg"
    />
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="p-3 border border-gray-300 rounded-lg"
    >
      <option value="">🎯 Category</option>
      <option value="Music">Music</option>
      <option value="Tech">Tech</option>
      <option value="Sports">Sports</option>
      <option value="Art">Art</option>
      <option value="Business">Business</option>
    </select>
    <input
      type="date"
      value={date}
      onChange={(e) => setDate(e.target.value)}
      className="p-3 border border-gray-300 rounded-lg"
    />
    <button
      type="submit"
      className="bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition px-4 py-3"
    >
      🔎 Filter
    </button>
  </form>

  {/* Events Grid */}
  {events.length === 0 ? (
    <p className="text-center text-gray-600 text-lg">😕 No events found. Try different filters.</p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10">
      {events.map((event) => (
        <div
          key={event._id}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-transform hover:-translate-y-1 overflow-hidden w-full"
        >
          <img
            src={event.image || 'https://via.placeholder.com/400x200?text=No+Image'}
            alt={event.title}
            className="w-full h-[60vh] object-cover"
          />
          <div className="p-8 space-y-4">
            <h2 className="text-3xl font-bold text-indigo-700">{event.title}</h2>
            <p className="text-md text-gray-600">{event.description || 'No description available. Join us for an exciting experience and explore more!'}</p>
            <p className="text-sm text-gray-600">📍 {event.location}</p>
            <p className="text-sm text-gray-600">📅 {new Date(event.date).toLocaleDateString()}</p>
            <p className="text-sm text-gray-600">🕒 {event.time || 'Check event details for time'}</p>
            <p className="text-lg text-gray-800 font-semibold">₹{event.price}</p>
            <p className="text-sm text-gray-500">🎟 {event.availableSeats} seats available</p>
            <Link
              to={`/events/${event._id}`}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              🔍 View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

); }

export default Events;