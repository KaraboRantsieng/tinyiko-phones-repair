// Loader.jsx — Full-screen loading animation shown on first visit

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); return 100; }
        return prev + Math.random() * 18;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        inset: 0,
        background: "#020408",
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2rem",
      }}
    >
      {/* Animated logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center" }}
      >
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "2rem",
          letterSpacing: "-0.02em",
          color: "#e8edf5",
        }}>
          TINYIKO<span style={{ color: "#00d4ff" }}>.</span>
        </div>
        <div style={{
          fontSize: "0.65rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "#6b7a99",
          marginTop: "0.4rem",
        }}>
          Phones Repair
        </div>
      </motion.div>

      {/* Phone icon animation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: "3rem", filter: "drop-shadow(0 0 20px rgba(0,212,255,0.5))" }}
      >
        📱
      </motion.div>

      {/* Progress bar */}
      <div style={{ width: "200px" }}>
        <div style={{
          height: "1px",
          background: "rgba(0,212,255,0.1)",
          position: "relative",
          overflow: "hidden",
        }}>
          <motion.div
            style={{
              position: "absolute",
              top: 0, left: 0, height: "100%",
              background: "linear-gradient(90deg, #00d4ff, #7b2fff)",
              width: `${Math.min(progress, 100)}%`,
              transition: "width 0.15s ease",
            }}
          />
          {/* Scanline shimmer */}
          <motion.div
            animate={{ left: ["-100%", "200%"] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: 0, width: "40%", height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
            }}
          />
        </div>
        <div style={{
          marginTop: "0.75rem",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.65rem",
          letterSpacing: "0.1em",
          color: "#6b7a99",
        }}>
          <span>Initialising</span>
          <span style={{ color: "#00d4ff" }}>{Math.min(Math.round(progress), 100)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
