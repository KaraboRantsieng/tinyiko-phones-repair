// Hero.jsx — Full-screen hero with Spline 3D background, particles, and animated headline

import React, { useEffect, useRef, Suspense } from "react";
import { motion } from "framer-motion";

const WA_NUMBER = "27659613046";
const WA_QUOTE_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Tinyiko! I'd like to get a quote for my phone repair.")}`;
const WA_BOOK_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Tinyiko! I'd like to book a repair.")}`;

// Particle component
function Particles() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 35 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() > 0.6 ? "2px" : "1px",
            height: Math.random() > 0.6 ? "2px" : "1px",
            background: i % 5 === 0 ? "#7b2fff" : "#00d4ff",
            borderRadius: "50%",
            opacity: 0,
            animation: `particleFloat ${5 + Math.random() * 10}s ${Math.random() * 8}s linear infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes particleFloat {
          0% { opacity: 0; transform: translateY(0) scale(1); }
          10% { opacity: 0.7; }
          90% { opacity: 0.15; }
          100% { opacity: 0; transform: translateY(-100vh) scale(0.5); }
        }
      `}</style>
    </div>
  );
}

// Animated grid lines
function GridLines() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <svg width="100%" height="100%" style={{ opacity: 0.03 }}>
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

// Text animation variants
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "600px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "0 1.5rem",
      }}
    >
      {/* Radial gradient bg */}
      <div style={{
        position: "absolute", inset: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,212,255,0.09) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 85% 80%, rgba(123,47,255,0.07) 0%, transparent 60%),
          radial-gradient(ellipse 40% 30% at 10% 60%, rgba(0,212,255,0.04) 0%, transparent 50%)
        `,
        pointerEvents: "none",
      }} />

      {/* Grid lines */}
      <GridLines />

      {/* Floating particles */}
      <Particles />

      {/* Spline 3D — embedded as iframe for maximum compatibility */}
      <div style={{
        position: "absolute",
        inset: 0,
        opacity: 0.65,
        pointerEvents: "none",
      }}>
        <iframe
          src="https://my.spline.design/cloneofphoneboxanimated-TiKEQUipXYoI2VgPrTrfQpAZ/"
          frameBorder="0"
          width="100%"
          height="100%"
          title="3D Phone Animation"
          style={{ border: "none", display: "block" }}
          loading="lazy"
        />
      </div>

      {/* Hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: "820px",
        }}
      >
        {/* Location badge */}
        <motion.div variants={itemVariants}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            background: "rgba(0,212,255,0.07)",
            border: "1px solid rgba(0,212,255,0.25)",
            padding: "0.4rem 1.1rem",
            marginBottom: "2rem",
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#00d4ff",
          }}>
            <span style={{
              width: "6px", height: "6px",
              background: "#00d4ff",
              borderRadius: "50%",
              animation: "pulseDot 2s infinite",
              flexShrink: 0,
            }} />
            Mandela Square · Sebokeng · Gauteng
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: "#e8edf5",
            marginBottom: "1.5rem",
          }}
        >
          Fast. Reliable.{" "}
          <span style={{
            color: "#00d4ff",
            textShadow: "0 0 40px rgba(0,212,255,0.4), 0 0 80px rgba(0,212,255,0.15)",
          }}>
            Premium
          </span>
          <br />
          Phone Repairs.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            color: "#6b7a99",
            maxWidth: "460px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.65,
            fontWeight: 300,
          }}
        >
          Same-day repairs by certified technicians.
          Your device, restored to factory perfection.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a href="#contact" className="btn-primary">
            Book a Repair
          </a>
          <a
            href={WA_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            {/* WhatsApp SVG icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Get a Quote
          </a>
        </motion.div>

        {/* Brand trust line removed as requested */}
      </motion.div>

      {/* ...existing code... */}
    </section>
  );
}
