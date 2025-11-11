import React from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Service";
import Choose from "./pages/Choose";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer"
export default function App() {
  return (
    <main className="font-sans bg-gray-50 text-gray-900">
      <Home />
      <About />
      <Services />
      <Choose />
      <Contact />
      <Footer />
    </main>
  );
}
