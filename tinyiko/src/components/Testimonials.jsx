// Testimonials.jsx — Animated review cards with staggered entrance

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TESTIMONIALS = [
  {
    stars: 5,
    text: "My screen was completely shattered and they fixed it in under two hours. Looks brand new. The price was fair and the technician explained everything before starting. Will definitely be back.",
    name: "Thabo M.",
    location: "Sebokeng",
    initials: "TM",
    service: "Screen Replacement",
  },
  {
    stars: 5,
    text: "Dropped my Samsung in water and panicked. Tinyiko recovered it completely — I genuinely thought it was gone forever. Real professionals here. Beyond impressed.",
    name: "Nomvula L.",
    location: "Vereeniging",
    initials: "NL",
    service: "Water Damage Recovery",
  },
  {
    stars: 5,
    text: "Battery was dying by midday every day. New battery and now I get two full days easily. Came to Mandela Square, done in 45 minutes. Brilliant, honest service.",
    name: "Sipho K.",
    location: "Evaton",
    initials: "SK",
    service: "Battery Replacement",
  },
  {
    stars: 5,
    text: "My charging port was loose and my phone would disconnect while charging. Fixed perfectly — feels factory fresh. Great communication throughout the whole process.",
    name: "Refilwe D.",
    location: "Sebokeng Zone 7",
    initials: "RD",
    service: "Charging Port Repair",
  },
  {
    stars: 5,
    text: "Camera was completely blurry and I thought I needed a new phone. They repaired the lens module for a fraction of the cost of a new handset. Incredible value.",
    name: "Bongani N.",
    location: "Boipatong",
    initials: "BN",
    service: "Camera Repair",
  },
  {
    stars: 5,
    text: "Very professional setup. No nonsense, clean workspace, and they showed me the problem before fixing it. Exactly the kind of repair shop this area needed.",
    name: "Lerato M.",
    location: "Sebokeng",
    initials: "LM",
    service: "Screen Replacement",
  },
];

function Stars({ count }) {
  return (
    <div style={{ display: "flex", gap: "2px", marginBottom: "1rem" }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#00d4ff", fontSize: "0.9rem" }}>★</span>
      ))}
    </div>
  );
}

function TestiCard({ testi, index, inView }) {
  const { stars, text, name, location, initials, service } = testi;
  const delay = (index % 3) * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.35)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.12)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(0,212,255,0.12)",
        padding: "2rem",
        transition: "all 0.3s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top quote mark */}
      <div style={{
        position: "absolute",
        top: "1rem",
        right: "1.5rem",
        fontFamily: "'Syne', sans-serif",
        fontSize: "4rem",
        fontWeight: 800,
        color: "rgba(0,212,255,0.06)",
        lineHeight: 1,
        pointerEvents: "none",
        userSelect: "none",
      }}>
        "
      </div>

      <Stars count={stars} />

      <p style={{
        color: "#6b7a99",
        fontSize: "0.875rem",
        lineHeight: 1.7,
        fontStyle: "italic",
        marginBottom: "1.5rem",
        position: "relative",
      }}>
        "{text}"
      </p>

      {/* Service tag */}
      <div style={{
        fontSize: "0.62rem",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#00d4ff",
        marginBottom: "1.25rem",
        opacity: 0.7,
      }}>
        {service}
      </div>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div style={{
          width: "38px",
          height: "38px",
          background: "rgba(0,212,255,0.08)",
          border: "1px solid rgba(0,212,255,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: "0.75rem",
          color: "#00d4ff",
          flexShrink: 0,
        }}>
          {initials}
        </div>
        <div>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "0.875rem",
            color: "#e8edf5",
          }}>
            {name}
          </div>
          <div style={{ fontSize: "0.72rem", color: "#6b7a99" }}>{location}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" style={{ padding: "6rem 2rem", background: "#040810" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "0.75rem" }}
        >
          Customer Reviews
        </motion.p>
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginBottom: "3rem",
            color: "#e8edf5",
          }}
        >
          What Clients <span style={{ color: "#00d4ff" }}>Say</span>.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}>
          {TESTIMONIALS.map((testi, i) => (
            <TestiCard key={testi.name} testi={testi} index={i} inView={inView} />
          ))}
        </div>

        {/* Overall rating summary */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{
            marginTop: "3rem",
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: "3px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} style={{ color: "#00d4ff", fontSize: "1.2rem" }}>★</span>
            ))}
          </div>
          <span style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "1.5rem",
            color: "#00d4ff",
          }}>
            5.0
          </span>
          <span style={{ color: "#6b7a99", fontSize: "0.85rem" }}>
            average rating · 100% recommend
          </span>
        </motion.div>
      </div>
    </section>
  );
}
