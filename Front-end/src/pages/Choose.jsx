import React from "react";
import { Clock, Users, Headphones, Award } from "lucide-react";

export default function Choose() {
  const stats = [
    {
      icon: <Clock size={28} className="text-cyan-400" />,
      number: "99.8%",
      title: "On-time Delivery Rate",
      desc: "Industry-leading punctuality",
    },
    {
      icon: <Users size={28} className="text-cyan-400" />,
      number: "10000+",
      title: "Global Clients",
      desc: "Businesses trust us worldwide",
    },
    {
      icon: <Headphones size={28} className="text-cyan-400" />,
      number: "24/7",
      title: "Support Available",
      desc: "Round-the-clock assistance",
    },
    {
      icon: <Award size={28} className="text-cyan-400" />,
      number: "100+",
      title: "Transport Partners",
      desc: "Extensive network coverage",
    },
  ];

  return (
    <section className="relative py-24 text-white overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/assets/bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 🔹 Dark Overlay */}
      <div className="absolute inset-0 bg-[#021b33]/90 z-0"></div>

      {/* 🔹 Content */}
      <div className="relative z-10 text-center px-6 md:px-16">
        <p className="text-cyan-400 uppercase tracking-widest font-semibold mb-3">
          Why Choose Us
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Excellence in Numbers
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-16">
          Our track record speaks for itself. Trusted by thousands of businesses
          worldwide.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition shadow-lg"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-3xl font-bold mb-2">{item.number}</h3>
              <p className="text-lg font-medium">{item.title}</p>
              <p className="text-sm text-gray-300 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-300 mt-16 text-sm">
          Join thousands of satisfied clients who trust{" "}
          <span className="text-cyan-400 font-semibold">AKS Logistics</span>.
        </p>
      </div>
    </section>
  );
}
