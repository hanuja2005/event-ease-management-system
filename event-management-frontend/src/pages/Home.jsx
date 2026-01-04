import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import about from "../assets/about.jpg";
import featureImg from "../assets/feature.jpg";  
import celebrateImg from "../assets/celebrate.jpg";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 text-gray-800 overflow-hidden">
      <Navbar />
      

      {/* 1️⃣ Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative z-10">
        <div className="md:w-1/2 text-center md:text-left animate-fade-in-down">
          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 leading-tight drop-shadow-md">
            Organize. Discover. Experience.
          </h1>
          <p className="text-lg mt-4 mb-8 text-gray-700 max-w-md">
            Your complete solution to host events with ease — smart ticketing, engagement, analytics, all in one.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition shadow-md animate-pulse"
          >
            🚀 Create Account Now
          </Link>
        </div>
        <div className="md:w-1/2 flex justify-center animate-float">
          <img
            src={about}
            alt="EventEase Hero"
            className="w-[90%] max-w-md rounded-xl drop-shadow-xl"
          />
        </div>
      </section>

      {/* 2️⃣ What is EventEase */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-700 mb-6">What is EventEase?</h2>
        <p className="text-lg max-w-3xl mx-auto text-gray-700 mb-10">
          EventEase is a next-gen event management platform built for colleges, startups, and communities. From ticketing to feedback — it's your all-in-one solution.
        </p>
        <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold text-indigo-700 mb-2">🚀 Quick Setup</h3>
            <p>Create events in minutes with zero coding. Launch. Share. Done.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-indigo-700 mb-2">📱 Mobile First</h3>
            <p>Works on any device. Guests can book & check in easily.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-indigo-700 mb-2">📊 Powerful Insights</h3>
            <p>Track registrations, feedback & revenue with one dashboard.</p>
          </div>
        </div>
      </section>

      {/* 3️⃣ Why EventEase Works */}
      <section className="py-20 px-6 bg-indigo-50 text-center">
        <h2 className="text-4xl font-bold text-indigo-700 mb-8">Why EventEase Works</h2>
        <div className="grid sm:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            
            <h4 className="text-xl font-bold text-indigo-600 mb-3">🎯 AI-Powered Discovery</h4>
            <p>Smart search recommends events based on user interest.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h4 className="text-xl font-bold text-indigo-600 mb-3">🔐 Secure Ticketing</h4>
            <p>Every ticket has a unique QR and secure Stripe checkout.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h4 className="text-xl font-bold text-indigo-600 mb-3">📬 Email & SMS Reminders</h4>
            <p>Attendees never miss an event with timely alerts.</p>
          </div>
        </div>
      </section>

      {/* 4️⃣ Types of Events */}
      <section className="py-20 bg-gradient-to-br from-indigo-100 via-white to-blue-100 text-center">
        <h2 className="text-4xl font-bold text-blue-700 mb-10">We Power All Types of Events</h2>
        <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
          {["College Fests", "Workshops", "Webinars", "Hackathons", "Product Launches", "Cultural Events"].map((event, i) => (
            <div
              key={i}
              className="bg-white p-6 w-64 rounded-xl shadow-lg hover:scale-105 transition duration-300 animate-fade-in-up"
            >
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">{event}</h3>
              <p className="text-gray-600 text-sm">End-to-end ticketing, audience, and analytics support.</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5️⃣ Feature Cards Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <h2 className="text-4xl font-bold text-indigo-700">✨ Powerful Features</h2>
          <p className="text-gray-600 mt-2">Everything you need to run events seamlessly</p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 max-w-6xl mx-auto">
          <div className="md:w-1/2">
            <img
              src={featureImg}
              alt="Features"
              className="rounded-xl shadow-xl w-full max-w-md mx-auto animate-fade-in-up"
            />
          </div>
          <div className="md:w-1/2 grid gap-6">
            <div className="bg-indigo-50 p-6 rounded-xl shadow hover:scale-105 transition duration-300 border-l-4 border-indigo-500">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">📅 Event Scheduling</h3>
              <p>Plan and preview multi-day events with real-time insights.</p>
            </div>
            <div className="bg-indigo-50 p-6 rounded-xl shadow hover:scale-105 transition duration-300 border-l-4 border-indigo-500">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">📷 Media Gallery</h3>
              <p>Upload posters, galleries, and promo videos.</p>
            </div>
            <div className="bg-indigo-50 p-6 rounded-xl shadow hover:scale-105 transition duration-300 border-l-4 border-indigo-500">
              <h3 className="text-xl font-bold text-indigo-700 mb-2">📍 Venue Map Integration</h3>
              <p>Google Maps + location sharing for real-time navigation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ Post-Event Celebrate Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-14">
        <div className="md:w-1/2 animate-fade-in-left">
          <img
            src={celebrateImg}
            alt="Event Success"
            className="rounded-2xl shadow-xl"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-bold text-blue-700 mb-4">🎉 Celebrate Your Success</h2>
          <p className="text-gray-700 mb-6">
            After your event, get insights, feedback, and performance metrics. Understand your audience like never before.
          </p>
          <Link
            to="/signup"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-semibold transition shadow-md"
          >
            🚀 Start Hosting Now
          </Link>
        </div>
      </section>

      {/* 7️⃣ CTA Strip */}
      <section className="bg-blue-700 text-white py-14 text-center">
        <h3 className="text-3xl font-bold mb-4">Launch your next big event with EventEase</h3>
        <Link
          to="/signup"
          className="inline-block bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          💼 Create Your Account
        </Link>
      </section>
    </div>
  );
}

export default Home;
