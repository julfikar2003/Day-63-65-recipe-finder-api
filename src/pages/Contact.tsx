import React from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();

  const sendMe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
    navigate("/");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 px-4 py-12">
      <div className="w-full max-w-3xl bg-black/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-center text-white mb-10">
          Contact Us
        </h2>
        <form onSubmit={sendMe} className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-5 py-3 border border-pink-500 rounded-xl bg-black text-white placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-sm"
              required
            />
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-5 py-3 border border-pink-500 rounded-xl bg-black text-white placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-sm"
              required
            />
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-5 py-3 border border-pink-500 rounded-xl bg-black text-white placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-sm"
              required
            />
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full px-5 py-3 border border-pink-500 rounded-xl bg-black text-white placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-sm"
              required
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-3 rounded-full font-bold text-lg shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
