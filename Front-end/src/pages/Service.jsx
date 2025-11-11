import React from "react";
import { Truck, Plane, Ship, Warehouse, BarChart3 } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Truck size={30} className="text-white" />,
      title: "Freight Transportation",
      description:
        "Ground freight solutions with real-time tracking and guaranteed delivery times across all major routes.",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: <Plane size={30} className="text-white" />,
      title: "Air Cargo Management",
      description:
        "Express air freight services for time-sensitive shipments with priority handling and customs clearance.",
      color: "from-cyan-500 to-teal-400",
    },
    {
      icon: <Ship size={30} className="text-white" />,
      title: "Sea Freight Solutions",
      description:
        "Cost-effective ocean freight for bulk shipments with full container and LCL options worldwide.",
      color: "from-green-500 to-emerald-400",
    },
    {
      icon: <Warehouse size={30} className="text-white" />,
      title: "Warehousing & Distribution",
      description:
        "Secure storage facilities and efficient distribution systems to ensure your goods are safe and on time.",
      color: "from-emerald-500 to-lime-400",
    },
    {
      icon: <BarChart3 size={30} className="text-white" />,
      title: "Supply Chain Optimization",
      description:
        "Data-driven solutions to streamline operations, reduce costs, and enhance overall supply chain performance.",
      color: "from-blue-600 to-indigo-400",
    },
  ];

  return (
    <section className="py-24 px-8 md:px-24 bg-gray-50 text-gray-800">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="text-cyan-500 uppercase tracking-widest font-semibold mb-2">
          What We Offer
        </p>
        <h2 className="text-4xl font-bold mb-4">Our Core Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Comprehensive logistics solutions tailored to meet your unique business needs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
          >
            <div
              className={`w-12 h-12 rounded-lg mb-5 flex items-center justify-center bg-gradient-to-r ${service.color}`}
            >
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
