// WhyUs.jsx — Trust section with floating phone 3D-style diagram and differentiators

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const REASONS = [
  {
    num: "01",
    title: "Certified Technicians",
    desc: "Every repair is handled by trained professionals with deep device knowledge across all major brands.",
  },
  {
    num: "02",
    title: "Premium Quality Parts",
    desc: "We use OEM-specification components exclusively. No cheap replacements that fail within weeks.",
  },
  {
    num: "03",
    title: "Transparent Pricing",
    desc: "You receive a full quote before we touch anything. Zero surprise costs — ever.",
  },
  {
    num: "04",
    title: "Fast Turnaround",
    desc: "Most repairs completed the same day. We know your phone is your lifeline, so we don't waste your time.",
  },
];

// Animated phone diagram with orbit rings
function PhoneDiagram() {
  return (
    <div style={{
      position: "relative",
      height: "420px",
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(0,212,255,0.12)",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {/* Corner marks */}
      {["topLeft", "topRight", "bottomLeft", "bottomRight"].map((pos) => (
        <div key={pos} style={{
          position: "absolute",
          ...(pos.includes("top") ? { top: 0 } : { bottom: 0 }),
          ...(pos.includes("Left") ? { left: 0 } : { right: 0 }),
          width: "16px",
          height: "16px",
          borderTop: pos.includes("top") ? "1px solid rgba(0,212,255,0.3)" : "none",
          borderBottom: pos.includes("bottom") ? "1px solid rgba(0,212,255,0.3)" : "none",
          borderLeft: pos.includes("Left") ? "1px solid rgba(0,212,255,0.3)" : "none",
          borderRight: pos.includes("Right") ? "1px solid rgba(0,212,255,0.3)" : "none",
        }} />
      ))}

      {/* Orbit rings */}
      <div style={{
        position: "absolute",
        width: "280px", height: "280px",
        borderRadius: "50%",
        border: "1px dashed rgba(0,212,255,0.1)",
        animation: "orbit 22s linear infinite",
      }}>
        <div style={{
          position: "absolute",
          top: 0, left: "50%",
          width: "7px", height: "7px",
          background: "#00d4ff",
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 12px #00d4ff",
        }} />
      </div>
      <div style={{
        position: "absolute",
        width: "360px", height: "360px",
        borderRadius: "50%",
        border: "1px dashed rgba(123,47,255,0.08)",
        animation: "orbit 32s linear infinite reverse",
      }}>
        <div style={{
          position: "absolute",
          bottom: 0, left: "50%",
          width: "5px", height: "5px",
          background: "#7b2fff",
          borderRadius: "50%",
          transform: "translate(-50%, 50%)",
          boxShadow: "0 0 10px #7b2fff",
        }} />
      </div>

      {/* Phone body */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "relative", zIndex: 2 }}
      >
        {/* Phone frame */}
        <div style={{
          width: "140px",
          height: "280px",
          border: "2px solid rgba(0,212,255,0.6)",
          background: "rgba(0,212,255,0.03)",
          position: "relative",
          boxShadow: "0 0 40px rgba(0,212,255,0.12), inset 0 0 40px rgba(0,212,255,0.03)",
        }}>
          {/* Notch */}
          <div style={{
            position: "absolute",
            top: "8px", left: "50%",
            transform: "translateX(-50%)",
            width: "40px", height: "6px",
            background: "rgba(0,212,255,0.2)",
            borderRadius: "3px",
          }} />
          {/* Screen */}
          <div style={{
            position: "absolute",
            top: "22px", left: "8px", right: "8px", bottom: "24px",
            background: "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(123,47,255,0.08))",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}>
            {/* Screen UI elements */}
            <div style={{ width: "60%", height: "3px", background: "rgba(0,212,255,0.3)", borderRadius: "2px" }} />
            <div style={{ width: "80%", height: "2px", background: "rgba(255,255,255,0.1)", borderRadius: "2px" }} />
            <div style={{ width: "70%", height: "2px", background: "rgba(255,255,255,0.1)", borderRadius: "2px" }} />
            <div style={{ width: "40%", height: "16px", background: "rgba(0,212,255,0.15)", borderRadius: "2px", marginTop: "8px" }} />
          </div>
          {/* Home bar */}
          <div style={{
            position: "absolute",
            bottom: "8px", left: "50%",
            transform: "translateX(-50%)",
            width: "48px", height: "3px",
            background: "rgba(0,212,255,0.4)",
            borderRadius: "2px",
          }} />
        </div>
        {/* Volume buttons */}
        <div style={{
          position: "absolute",
          top: "60px", left: "-4px",
          width: "3px",
          height: "30px",
          background: "rgba(0,212,255,0.3)",
        }} />
        <div style={{
          position: "absolute",
          top: "100px", left: "-4px",
          width: "3px",
          height: "30px",
          background: "rgba(0,212,255,0.3)",
        }} />
        {/* Power button */}
        <div style={{
          position: "absolute",
          top: "80px", right: "-4px",
          width: "3px",
          height: "40px",
          background: "rgba(0,212,255,0.3)",
        }} />
      </motion.div>

      {/* Labels */}
      {[
        { text: "iPhones", x: "12%", y: "20%" },
        { text: "Samsung", x: "70%", y: "70%" },
        { text: "Huawei", x: "72%", y: "25%" },
        { text: "All Brands", x: "10%", y: "70%" },
      ].map(({ text, x, y }) => (
        <div key={text} style={{
          position: "absolute",
          left: x, top: y,
          fontSize: "0.6rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(107,122,153,0.5)",
        }}>
          {text}
        </div>
      ))}

      <style>{`@keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why"
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #040810 0%, #020408 100%)",
      }}
    >
      <div
        ref={ref}
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "0.75rem" }}
        >
          Our Edge
        </motion.p>

        {/* Two-column layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          marginTop: "1rem",
        }}
          className="why-grid"
        >
          {/* Left — Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                marginBottom: "2.5rem",
                color: "#e8edf5",
              }}
            >
              Why Customers{" "}
              <br />Trust <span style={{ color: "#00d4ff" }}>Tinyiko</span>.
            </motion.h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              {REASONS.map((reason, i) => (
                <motion.div
                  key={reason.num}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}
                >
                  <div style={{
                    width: "34px",
                    height: "34px",
                    background: "rgba(0,212,255,0.07)",
                    border: "1px solid rgba(0,212,255,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    color: "#00d4ff",
                  }}>
                    {reason.num}
                  </div>
                  <div>
                    <h4 style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      marginBottom: "0.3rem",
                      color: "#e8edf5",
                    }}>
                      {reason.title}
                    </h4>
                    <p style={{ color: "#6b7a99", fontSize: "0.85rem", lineHeight: 1.55 }}>
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Phone diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <PhoneDiagram />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
