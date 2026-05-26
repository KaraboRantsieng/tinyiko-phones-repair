// Services.jsx — Service cards with glassmorphism, hover effects, and scroll animations

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SERVICES = [
  {
    icon: "🖥️",
    title: "Screen Replacement",
    desc: "Cracked, shattered, or unresponsive screens replaced with premium OEM-quality displays. Restored clarity, colour accuracy, and touch sensitivity — guaranteed.",
    tag: "Most Popular",
    color: "#00d4ff",
  },
  {
    icon: "🔋",
    title: "Battery Replacement",
    desc: "Draining fast? We swap in genuine-spec batteries to restore full-day performance. Includes a health check, calibration, and charging system test.",
    tag: "Same Day",
    color: "#7b2fff",
  },
  {
    icon: "💧",
    title: "Water Damage Recovery",
    desc: "Don't give up on your device. Our ultrasonic board-cleaning process recovers water-damaged phones that other shops write off as beyond repair.",
    tag: "Advanced",
    color: "#00d4ff",
  },
  {
    icon: "📷",
    title: "Camera Repair",
    desc: "Blurry photos, broken lenses, or front camera failures — we restore your camera system to factory-sharp precision. Rear, front, and ultrawide modules.",
    tag: "Specialised",
    color: "#7b2fff",
  },
  {
    icon: "🔊",
    title: "Speaker & Mic Repair",
    desc: "No sound, distorted audio, or muffled calls? We diagnose and replace speaker units and microphones with precision-matched components.",
    tag: "Quick Fix",
    color: "#00d4ff",
  },
  {
    icon: "⚡",
    title: "Charging Port Repair",
    desc: "Loose, bent, or non-functional charging ports repaired or replaced. We also clean dust-clogged USB-C and Lightning ports free of charge.",
    tag: "Quick Fix",
    color: "#7b2fff",
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.45)";
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.background = "rgba(0,212,255,0.03)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.15)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      }}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(0,212,255,0.15)",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {/* Corner accent */}
      <div style={{
        position: "absolute",
        top: 0, right: 0,
        width: "40px", height: "40px",
        borderBottom: `1px solid rgba(0,212,255,0.2)`,
        borderLeft: `1px solid rgba(0,212,255,0.2)`,
        pointerEvents: "none",
      }} />

      {/* Icon */}
      <div style={{
        width: "52px",
        height: "52px",
        background: `rgba(${service.color === "#00d4ff" ? "0,212,255" : "123,47,255"},0.08)`,
        border: `1px solid rgba(${service.color === "#00d4ff" ? "0,212,255" : "123,47,255"},0.2)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.5rem",
        marginBottom: "1.5rem",
      }}>
        {service.icon}
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: "1.1rem",
        letterSpacing: "-0.01em",
        marginBottom: "0.75rem",
        color: "#e8edf5",
      }}>
        {service.title}
      </h3>

      {/* Description */}
      <p style={{
        color: "#6b7a99",
        fontSize: "0.875rem",
        lineHeight: 1.65,
      }}>
        {service.desc}
      </p>

      {/* Tag */}
      <div style={{
        display: "inline-block",
        marginTop: "1.25rem",
        fontSize: "0.65rem",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: service.color,
        borderBottom: `1px solid ${service.color}40`,
        paddingBottom: "1px",
      }}>
        {service.tag}
      </div>
    </motion.div>
  );
}

export default function Services() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section
      id="services"
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #020408 0%, #040810 100%)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div ref={titleRef} style={{ marginBottom: "3rem" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#00d4ff",
              marginBottom: "0.75rem",
            }}
          >
            What We Fix
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#e8edf5",
            }}
          >
            Expert Repairs.{" "}
            <span style={{ color: "#00d4ff" }}>Every Device.</span>
          </motion.h2>
        </div>

        {/* Services grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <p style={{ color: "#6b7a99", fontSize: "0.875rem", marginBottom: "1.25rem" }}>
            Not sure if we can fix your device?
          </p>
          <a
            href={`https://wa.me/27659613046?text=${encodeURIComponent("Hi Tinyiko! I have a repair question.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Ask Us Anything →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
