import { useState } from 'react';
import axios from "axios";


function UserProfile() {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '', // fetched from Firebase maybe
    phone: '',
    alternatePhone: '',
    tempAddress: '',
    permAddress: '',
    place: ''
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/profile", profile);
    console.log("✅ Server response:", res.data);
    alert("Profile saved successfully!");
  } catch (err) {
    console.error("❌ Error saving profile:", err);
    alert("Failed to save profile. Try again!");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center">Your Profile</h2>
        <form onSubmit={handleSubmit} className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <input name="firstName" onChange={handleChange} value={profile.firstName} placeholder="First Name" className="p-3 border border-gray-300 rounded-lg" required />
          <input name="lastName" onChange={handleChange} value={profile.lastName} placeholder="Last Name" className="p-3 border border-gray-300 rounded-lg" required />
          <input  type="email"name="email" value={profile.email}onChange={handleChange} placeholder="Email Address" className="p-3 border border-gray-300 rounded-lg " />
          <input name="phone" onChange={handleChange} value={profile.phone} placeholder="Phone Number" className="p-3 border border-gray-300 rounded-lg" required />
          <input name="alternatePhone" onChange={handleChange} value={profile.alternatePhone} placeholder="Alternate Phone Number" className="p-3 border border-gray-300 rounded-lg" />
          <input name="place" onChange={handleChange} value={profile.place} placeholder="Place" className="p-3 border border-gray-300 rounded-lg" required />
          <textarea name="tempAddress" onChange={handleChange} value={profile.tempAddress} placeholder="Temporary Address" className="p-3 border border-gray-300 rounded-lg col-span-full" rows="2"></textarea>
          <textarea name="permAddress" onChange={handleChange} value={profile.permAddress} placeholder="Permanent Address" className="p-3 border border-gray-300 rounded-lg col-span-full" rows="2"></textarea>

          <button type="submit" className="col-span-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition mt-2">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserProfile;