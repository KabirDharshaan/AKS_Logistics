import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B2239] text-gray-300 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <div className="flex items-center mb-4">
            <div className="bg-teal-500 p-2 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-white ml-2">AKS Logistics</h2>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            Delivering excellence through technology-driven freight management and on-time solutions
            worldwide.
          </p>

          <div className="flex space-x-3 mt-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-md hover:bg-teal-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-md hover:bg-teal-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-md hover:bg-teal-500 transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-md hover:bg-teal-500 transition">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-400 transition">Home</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">About</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Services</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-400 transition">Freight Transportation</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Air Cargo</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Sea Freight</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Warehousing</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-teal-400" />
              <span>contact@akslogistics.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-teal-400" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin size={18} className="text-teal-400" />
              <span>123 Logistics Ave, Commerce City, NY 10001</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2025 AKS Logistics. All rights reserved.</p>
        <div className="flex space-x-6 mt-3 md:mt-0">
          <a href="#" className="hover:text-teal-400 transition">Privacy Policy</a>
          <a href="#" className="hover:text-teal-400 transition">Terms of Service</a>
          <a href="#" className="hover:text-teal-400 transition">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
