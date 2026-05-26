// App.jsx — Tinyiko Phones Repair
// Root component — assembles all sections in order

import React, { useEffect, useState, useRef } from "react";
import "./index.css";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Hide loader after 2.8s
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const pct = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollProgress(Math.min(pct, 100));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress indicator */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Loading screen */}
      {loading && <Loader />}

      {/* Main site */}
      <div style={{ opacity: loading ? 0 : 1, transition: "opacity 0.5s ease" }}>
        <Navbar />
        <main>
          <Hero />
          <div className="glow-divider" />
          <Stats />
          <div className="glow-divider" />
          <Services />
          <div className="glow-divider" />
          <WhyUs />
          <div className="glow-divider" />
          <Pricing />
          <div className="glow-divider" />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}
