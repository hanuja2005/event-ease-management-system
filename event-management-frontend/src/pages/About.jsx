import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import concertImg from "../assets/concert.jpg"; // ✅ Image for illustration

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-indigo-50 text-gray-800 pt-24 px-6">
      {/* ✅ Navbar */}
      <Navbar />

      {/* 🔷 Intro */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 animate-fade-in-down">
          About EventEase
        </h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          EventEase is your trusted event partner, built to simplify event organization, promotion,
          and participation. Whether it's college fests, tech meetups, concerts, or workshops – 
          we’re here to power your event success.
        </p>
      </div>

      {/* 🔹 Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
        {[
          { icon: "🛠️", title: "Easy Management", desc: "Create, edit & control your events in minutes." },
          { icon: "🎫", title: "Smart Ticketing", desc: "Digital QR codes, Stripe payments, and real-time booking." },
          { icon: "📢", title: "Wider Reach", desc: "Promote your events to a large, targeted audience." }
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow-md transform transition duration-300 hover:-translate-y-2 hover:shadow-xl text-center"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-indigo-700 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* 🔹 Why Choose Us */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">Why EventEase?</h2>
        <ul className="text-gray-700 space-y-3 list-disc list-inside text-left max-w-xl mx-auto">
          <li>🚀 Powerful Admin Dashboard</li>
          <li>🔒 Secure Authentication & Payments</li>
          <li>📱 Mobile-Responsive Design</li>
          <li>💬 Email Notifications, Reminders & QR-based check-ins</li>
          <li>📈 Real-time Analytics and User Insights</li>
        </ul>
      </div>

      {/* 🔹 Illustration */}
      <div className="flex justify-center mb-20">
        <img
          src={concertImg}
          alt="About EventEase"
          className="rounded-2xl shadow-xl w-full max-w-3xl animate-fade-in-up"
        />
      </div>

      {/* 🔹 CTA */}
      <div className="text-center pb-20">
        <h3 className="text-2xl font-semibold mb-4">Ready to explore the best of events?</h3>
        <Link
          to="/signup"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-medium transition shadow-md"
        >
          🚀 Create Your Account
        </Link>
      </div>
    </div>
  );
}

export default About;
