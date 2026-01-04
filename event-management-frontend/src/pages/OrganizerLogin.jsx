import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function OrganizerLogin() {
  // Replace with your logic if organizer data is in DB
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'organizer@eventease.com' && password === 'organize123') {
      navigate('/organizer-dashboard');
    } else {
      setError('Invalid organizer credentials ❌');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-yellow-600">Event Organizer Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Organizer Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
          <button type="submit" className="w-full bg-yellow-500 text-white py-3 rounded-lg">Login</button>
          {error && <p className="text-red-500 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default OrganizerLogin;