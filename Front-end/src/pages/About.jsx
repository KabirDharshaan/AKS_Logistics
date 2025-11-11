import React from "react";
import { Globe, Shield, Zap, Users } from "lucide-react";
import aboutImg from "../assets/bg_index (1).jpeg"; 

export default function About() {
  return (
    <section className="bg-white text-gray-800 py-20 px-8 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side - Image */}
        <div className="relative w-full md:w-1/2">
          <img
            src={aboutImg}
            alt="AKS Logistics Office"
            className="rounded-2xl shadow-lg w-full h-auto object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-cyan-500 text-white px-6 py-4 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold leading-none">25+</h2>
            <p className="text-sm font-medium mt-1">Years of Excellence</p>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full md:w-1/2">
          <h4 className="text-cyan-500 font-semibold uppercase tracking-widest mb-2">
            About AKS Logistics
          </h4>
          <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
           AKS Logistics is one of Singapore’s leading freight-forwarding & logistics provider that offers one-stop logistics solutions to our customers. We provide services such as warehousing, local distribution, international freight and logistics solutions to our customers to support their Singapore businesses.
          </p>
          <p className="text-gray-600 leading-relaxed mb-10">
            Our commitment extends beyond moving goods — we create seamless supply
            chain experiences that empower businesses to scale globally with confidence.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-3 rounded-xl">
                <Globe className="text-cyan-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold">Global Network</h4>
                <p className="text-sm text-gray-500">Operating in 50+ countries</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-3 rounded-xl">
                <Zap className="text-cyan-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold">Fast Delivery</h4>
                <p className="text-sm text-gray-500">Express shipping solutions</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-3 rounded-xl">
                <Shield className="text-cyan-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold">Secure & Safe</h4>
                <p className="text-sm text-gray-500">Advanced tracking systems</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-3 rounded-xl">
                <Users className="text-cyan-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold">Expert Team</h4>
                <p className="text-sm text-gray-500">Industry professionals</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
