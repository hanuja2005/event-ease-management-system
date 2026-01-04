// src/pages/RoleSelection.jsx
import { useNavigate } from 'react-router-dom';

function RoleSelection() {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    navigate(`/signup/${role}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
      <h1 className="text-3xl font-bold text-indigo-700 mb-8">Select Your Role</h1>
      <div className="grid gap-6">
        <button
          onClick={() => handleRoleSelect('user')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
        >
          Sign Up as User
        </button>
        <button
          onClick={() => handleRoleSelect('admin')}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-semibold"
        >
          Sign Up as Admin
        </button>
        <button
          onClick={() => handleRoleSelect('organizer')}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold"
        >
          Sign Up as Event Organizer
        </button>
      </div>
    </div>
  );
}

export default RoleSelection;