

import React from "react";
import { ArrowRight, Package } from "lucide-react";
import logo from "../assets/logo_main.png"; 

export default function Home() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-24 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2023/03/427_AdobeStock_548879234-scaled.jpeg')",
      }}
    >
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center py-6 px-8 md:px-24 z-20">
        <div className="flex items-center">
          {/* ✅ Big Logo */}
          <img
            src={logo}
            alt="AKS Logistics Logo"
            className="w-32 md:w-40 h-auto object-contain"
          />
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">About</li>
          <li className="hover:text-cyan-400 cursor-pointer">Services</li>
          <li className="hover:text-cyan-400 cursor-pointer">Why Us</li>
          <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
        </ul>

        <button className="bg-cyan-500 hover:bg-cyan-600 transition px-5 py-2 rounded-md font-medium">
          Get a Quote
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl mt-16">
        <p className="text-cyan-400 uppercase tracking-widest font-semibold mb-3">
          Global Logistics Solutions
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Delivering <span className="text-cyan-400">Trust.</span>
          <br />
          <span className="text-cyan-400">Speed.</span> Global Reach.
        </h1>
        <p className="text-gray-300 mb-8 text-lg">
          AKS Logistics provides world-class logistics and supply chain
          solutions across continents. Experience seamless freight management
          with cutting-edge technology.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 transition text-white font-medium px-6 py-3 rounded-md">
            Get a Quote <ArrowRight size={18} />
          </button>
          <button className="flex items-center gap-2 border border-gray-400 hover:border-cyan-400 hover:text-cyan-400 transition text-white font-medium px-6 py-3 rounded-md">
            <Package size={18} /> Track Shipment
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center items-start p-1">
          <div className="w-1 h-2 bg-gray-300 rounded-full animate-bounce"></div>
        </div>
      </div>

      {/* Floating Icon */}
      <div className="absolute bottom-10 right-10 bg-cyan-500/10 p-6 rounded-full border border-cyan-500/30">
        <Package className="text-cyan-400" size={28} />
      </div>
    </section>
  );
}

