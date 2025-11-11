import { Mail, Phone, MapPin, Send, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20 px-6 md:px-20 font-inter">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="text-sky-500 font-semibold tracking-wider uppercase">
          Get In Touch
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
          Let’s Move Your Business Forward
        </h2>
        <p className="text-gray-600 mt-4 text-lg">
          Reach out to AKS Logistics for reliable, end-to-end logistics support
        </p>
      </div>

      {/* Contact Section */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Left Section */}
        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-center bg-white shadow-md rounded-2xl p-5">
            <div className="bg-sky-100 text-sky-500 p-3 rounded-xl">
              <Mail size={28} />
            </div>
            <div className="ml-4">
              <p className="text-gray-500 text-sm font-semibold">Email</p>
              <p className="text-gray-800 text-lg font-medium">
                contact@akslogistics.com
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center bg-white shadow-md rounded-2xl p-5">
            <div className="bg-sky-100 text-sky-500 p-3 rounded-xl">
              <Phone size={28} />
            </div>
            <div className="ml-4">
              <p className="text-gray-500 text-sm font-semibold">Phone</p>
              <p className="text-gray-800 text-lg font-medium">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center bg-white shadow-md rounded-2xl p-5">
            <div className="bg-sky-100 text-sky-500 p-3 rounded-xl">
              <MapPin size={28} />
            </div>
            <div className="ml-4">
              <p className="text-gray-500 text-sm font-semibold">Address</p>
              <p className="text-gray-800 text-lg font-medium">
                123 Logistics Ave, Commerce City, NY 10001
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white shadow-md rounded-2xl p-10 flex flex-col items-center justify-center">
            <MapPin size={40} className="text-sky-500" />
            <p className="mt-2 text-gray-800 font-medium">Interactive Map</p>
            <p className="text-gray-500 text-sm">Location: New York</p>
          </div>

          {/* Social Media */}
          <div className="mt-6">
            <p className="text-gray-700 font-semibold mb-4">
              Follow us on social media
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-[#001F3F] p-3 rounded-lg text-white">
                <Facebook size={22} />
              </a>
              <a href="#" className="bg-[#001F3F] p-3 rounded-lg text-white">
                <Twitter size={22} />
              </a>
              <a href="#" className="bg-[#001F3F] p-3 rounded-lg text-white">
                <Linkedin size={22} />
              </a>
              <a href="#" className="bg-[#001F3F] p-3 rounded-lg text-white">
                <Instagram size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@company.com"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell us about your logistics needs..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg w-full shadow-md transition"
            >
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
