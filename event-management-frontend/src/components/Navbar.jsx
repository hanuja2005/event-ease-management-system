import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { FaUserCircle } from "react-icons/fa";
import { useState, useEffect } from "react";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Listen storage change (login/logout update immediate ah reflect aagum)
  useEffect(() => {
    const checkLogin = () => {
      const status = localStorage.getItem("isLoggedIn") || sessionStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };

    // First time check
    checkLogin();

    // Storage event listener
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    setIsLoggedIn(false);
    alert("✅ You have been logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50 border-b border-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-full shadow-md" />
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            EventEase
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-6 text-[17px] font-semibold">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/about" className="hover:text-indigo-600">About</Link>
          <Link to="/events" className="hover:text-indigo-600">Events</Link>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>

          {/* 👉 Login/Logout condition */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow-md transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2 rounded-full shadow-md transition"
            >
              Login
            </Link>
          )}

          <Link to="/profile" className="text-indigo-700 hover:text-indigo-900 text-2xl">
            <FaUserCircle />
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
