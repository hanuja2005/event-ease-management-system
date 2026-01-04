import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreateEvent() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    price: '',
    isFree: false,
    capacity: '',
    discount: '',
    image: ''
  });

  // ✅ Check user role
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser || storedUser.role !== 'organizer') {
      alert('❌ Access Denied: You are not an organizer');
      navigate('/events');
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const eventData = {
        ...formData,
        organizer: user._id // 🔗 Add logged-in user ID
      };

      await axios.post('http://localhost:5000/api/events', eventData);
      alert('✅ Event Created Successfully!');
      navigate('/events');
    } catch (error) {
      console.error('Error creating event:', error);
      alert('❌ Failed to create event');
    }
  };

  // ✅ UI
  return (
    <div className="max-w-xl mx-auto mt-12 p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">🎉 Create a New Event</h2>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="p-3 border rounded" required />
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="p-3 border rounded" rows="3" />
        <input type="date" name="date" value={formData.date} onChange={handleChange} className="p-3 border rounded" required />
        <input type="time" name="time" value={formData.time} onChange={handleChange} className="p-3 border rounded" required />
        <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="p-3 border rounded" />
        <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" className="p-3 border rounded" />
        <input type="number" name="discount" value={formData.discount} onChange={handleChange} placeholder="Discount (%)" className="p-3 border rounded" />
        <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} placeholder="Capacity" className="p-3 border rounded" />
        <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL" className="p-3 border rounded" />

        <label className="flex gap-2 items-center">
          <input type="checkbox" name="isFree" checked={formData.isFree} onChange={handleChange} />
          <span className="text-sm text-gray-700">Free Event</span>
        </label>

        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded">
          ➕ Create Event
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;
