import { FaFacebook, FaInstagram, FaEnvelope, FaPhoneAlt, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-100 via-white to-purple-100 text-gray-800 pt-10 border-t border-blue-200 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">

        {/* Contact */}
        <div id="contact">
          <h2 className="text-xl font-bold text-indigo-700 mb-3">📞 Contact Us</h2>
          <p className="flex items-center gap-2 text-sm">
            <FaEnvelope className="text-indigo-600" />
            <a href="mailto:eventease@gmail.com" className="hover:underline">eventease@gmail.com</a>
          </p>
          <p className="flex items-center gap-2 mt-2 text-sm">
            <FaPhoneAlt className="text-indigo-600" />
            +91 87654 32100
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold text-indigo-700 mb-3">🧭 Quick Links</h2>
          <ul className="text-sm space-y-2">
            <li><a href="/events" className="hover:text-indigo-600 transition">Browse Events</a></li>
            <li><a href="/login" className="hover:text-indigo-600 transition">Login</a></li>
            <li><a href="/register" className="hover:text-indigo-600 transition">Sign Up</a></li>
            <li><a href="/about" className="hover:text-indigo-600 transition">About Us</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="text-xl font-bold text-indigo-700 mb-3">🌐 Follow Us</h2>
          <div className="flex gap-4 text-2xl text-indigo-600">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">
              <FaFacebook />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 transition">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-xl font-bold text-indigo-700 mb-3">📬 Stay Updated</h2>
          <p className="text-sm mb-2">Subscribe to get event updates and offers.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-2 w-full rounded border border-gray-300 text-sm"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-sm text-gray-600 border-t border-blue-200 py-4 bg-white">
        © 2025 <span className="font-semibold text-indigo-600">EventEase</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;