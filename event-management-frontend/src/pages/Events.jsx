import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');

  const fetchEvents = async () => {
    try {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (category) query.append('category', category);
      if (location) query.append('location', location);
      if (date) query.append('date', date);

      const res = await axios.get(`http://localhost:5000/api/events?${query.toString()}`);
      setEvents(res.data);
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-indigo-700">🎉 Browse Events</h1>

      {/* Filter Inputs */}
      <form onSubmit={handleFilter} className="grid sm:grid-cols-4 gap-4 mb-10">
        <input
          type="text"
          placeholder="🔍 Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border border-gray-300 rounded"
        />
        <input
          type="text"
          placeholder="📍 Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="p-3 border border-gray-300 rounded"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 border border-gray-300 rounded"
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
          className="p-3 border border-gray-300 rounded"
        />
      </form>

      {/* Events Grid */}
      {events.length === 0 ? (
        <p className="text-center text-gray-600">No events found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 overflow-hidden"
            >
              {/* Event Image */}
              <img
                src={event.image || 'https://via.placeholder.com/400x200?text=No+Image'}
                alt={event.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-bold text-indigo-700 mb-1">{event.title}</h2>
                <p className="text-sm text-gray-600 mb-1">📍 {event.location}</p>
                <p className="text-sm text-gray-600 mb-1">📅 {new Date(event.date).toLocaleDateString()}</p>
                <p className="text-sm text-gray-700 font-semibold">₹{event.price}</p>
                <Link
                  to={`/events/${event._id}`}
                   className="block mt-5 bg-indigo-600 hover:bg-indigo-700 text-white text-center py-3 rounded-xl font-semibold transition-transform transform hover:-translate-y-1 shadow-md hover:shadow-lg">

                  🔍 View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Events;