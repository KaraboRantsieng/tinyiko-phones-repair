// Pricing.jsx — Single all-inclusive pricing option with WhatsApp quote CTA

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const WA_BASE = "https://wa.me/27659613046?text=";

const PLAN = {
  label: "All-Inclusive Repair",
  name: "Screen, Battery, Water Damage & More",
  from: "R300",
  note: "WhatsApp for a quote",
  features: [
    "Screen replacement, battery swap, charging port repair",
    "Water damage recovery and software troubleshooting",
    "Diagnosis and full quote before any repair begins",
    "30-day workmanship warranty on completed repairs",
    "Transparent pricing with no hidden fees",
  ],
  waMsg: "Hi Tinyiko! I need a quote for an all-inclusive phone repair.",
};

function PriceCard({ plan, inView }) {
  const { label, name, from, note, features, waMsg } = plan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        background: "rgba(0,212,255,0.04)",
        border: "1px solid rgba(0,212,255,0.45)",
        padding: "2rem",
        position: "relative",
        maxWidth: "760px",
        margin: "0 auto",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.45)";
      }}
    >
      <div style={{
        position: "absolute",
        top: "-1px",
        right: "1.5rem",
        background: "#00d4ff",
        color: "#000",
        fontSize: "0.6rem",
        fontWeight: 700,
        fontFamily: "'Syne', sans-serif",
        letterSpacing: "0.14em",
        padding: "0.25rem 0.75rem",
        textTransform: "uppercase",
      }}>
        Recommended
      </div>

      <div style={{
        fontSize: "0.65rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "#6b7a99",
        marginBottom: "0.4rem",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "1.35rem",
        letterSpacing: "-0.01em",
        marginBottom: "1.5rem",
        color: "#e8edf5",
      }}>
        {name}
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#6b7a99",
        }}>
          Starting from
        </div>
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "2.8rem",
          color: "#00d4ff",
          lineHeight: 1,
          marginTop: "0.2rem",
          textShadow: "0 0 20px rgba(0,212,255,0.3)",
        }}>
          {from}
        </div>
        <div style={{ fontSize: "0.72rem", color: "#6b7a99", marginTop: "0.25rem" }}>
          {note}
        </div>
      </div>

      <div style={{ height: "1px", background: "rgba(0,212,255,0.1)", margin: "1.5rem 0" }} />

      <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {features.map((f) => (
          <li key={f} style={{
            display: "flex",
            gap: "0.6rem",
            alignItems: "flex-start",
            fontSize: "0.85rem",
            color: "#6b7a99",
            lineHeight: 1.4,
          }}>
            <span style={{ color: "#00d4ff", fontSize: "0.7rem", marginTop: "2px", flexShrink: 0 }}>→</span>
            {f}
          </li>
        ))}
      </ul>

      <a
        href={`${WA_BASE}${encodeURIComponent(waMsg)}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          textAlign: "center",
          padding: "0.9rem 1.2rem",
          border: "1px solid rgba(0,212,255,0.4)",
          background: "rgba(0,212,255,0.08)",
          color: "#e8edf5",
          fontSize: "0.78rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textDecoration: "none",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#00d4ff";
          e.currentTarget.style.color = "#000";
          e.currentTarget.style.borderColor = "#00d4ff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(0,212,255,0.08)";
          e.currentTarget.style.color = "#e8edf5";
          e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)";
        }}
      >
        Get a Quote
      </a>
    </motion.div>
  );
}

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" style={{ padding: "6rem 2rem", background: "#020408" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "0.75rem" }}
        >
          Investment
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
          Transparent <span style={{ color: "#00d4ff" }}>Pricing</span> Always.
        </motion.h2>

        <PriceCard plan={PLAN} inView={inView} />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{
            textAlign: "center",
            color: "#6b7a99",
            fontSize: "0.78rem",
            marginTop: "2rem",
            lineHeight: 1.6,
          }}
        >
          All repairs are quoted through WhatsApp before any work begins. No hidden fees.
        </motion.p>
      </div>
    </section>
  );
}
