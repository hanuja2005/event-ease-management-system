import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [pendingEvents, setPendingEvents] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchPendingEvents();
    fetchAnalytics();
  }, []);

  const fetchPendingEvents = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/pending-events');
    setPendingEvents(res.data);
  };

  const approveEvent = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/approve/${id}`);
    fetchPendingEvents();
  };

  const fetchAnalytics = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/analytics');
    setAnalytics(res.data);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">👩‍💼 Admin Dashboard</h1>

      {/* Pending Events */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">Pending Events</h2>
        {pendingEvents.map(event => (
          <div key={event._id} className="bg-white shadow p-4 mb-3 rounded flex justify-between items-center">
            <div>
              <p className="font-bold">{event.title}</p>
              <p className="text-sm text-gray-500">📍 {event.location} | 📅 {new Date(event.date).toLocaleDateString()}</p>
            </div>
            <button
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={() => approveEvent(event._id)}
            >
              ✅ Approve
            </button>
          </div>
        ))}
      </div>

      {/* Analytics */}
      {analytics && (
        <div className="bg-indigo-50 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-indigo-700">📊 Event Analytics</h2>
          <p>Total Revenue: ₹{analytics.totalRevenue}</p>
          <p>Total Bookings: {analytics.totalBookings}</p>
          <h3 className="mt-4 font-semibold">Ticket Sales per Event:</h3>
          <ul className="list-disc ml-6 mt-2">
            {Object.entries(analytics.eventSales).map(([event, count]) => (
              <li key={event}>{event}: {count} tickets</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;