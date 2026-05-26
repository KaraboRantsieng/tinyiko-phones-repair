// Stats.jsx — Animated statistics bar with counter animation on scroll

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 500, suffix: "+", label: "Devices Repaired" },
  { value: 24, suffix: "h", label: "Same-Day Service" },
  { value: 99, suffix: "%", label: "Success Rate" },
  { value: 3, suffix: "yr", label: "In Business" },
];

// Animated counter hook
function useCounter(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatItem({ value, suffix, label, index, triggered }) {
  const count = useCounter(value, 1200, triggered);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={triggered ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        background: "#040810",
        padding: "2.5rem 2rem",
        textAlign: "center",
        flex: 1,
        minWidth: "160px",
        borderRight: index < STATS.length - 1 ? "1px solid rgba(0,212,255,0.08)" : "none",
      }}
    >
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
        color: "#00d4ff",
        letterSpacing: "-0.04em",
        lineHeight: 1,
        textShadow: "0 0 30px rgba(0,212,255,0.3)",
      }}>
        {triggered ? count : 0}{suffix}
      </div>
      <div style={{
        marginTop: "0.6rem",
        fontSize: "0.72rem",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#6b7a99",
        fontWeight: 500,
      }}>
        {label}
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="stats"
      ref={ref}
      style={{
        background: "#040810",
        padding: "0",
        overflow: "hidden",
      }}
    >
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        border: "1px solid rgba(0,212,255,0.08)",
        borderLeft: "none",
        borderRight: "none",
      }}>
        {STATS.map((stat, i) => (
          <StatItem key={stat.label} {...stat} index={i} triggered={inView} />
        ))}
      </div>
    </section>
  );
}
