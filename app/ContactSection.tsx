"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-pink-50">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-10">
          <h2 className="text-4xl font-bold mb-8 text-pink-400 text-center">Contact Us</h2>

          <form className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block mb-2 font-medium text-gray-700">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block mb-2 font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block mb-2 font-medium text-gray-700">Message</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-pink-400 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-500 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}



