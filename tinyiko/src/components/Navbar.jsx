// Navbar.jsx — Sticky navbar with glassmorphism blur effect
// Tracks active section on scroll, includes mobile hamburger menu

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const WA_NUMBER = "27659613046";
const WA_URL = `https://wa.me/${WA_NUMBER}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll for navbar background opacity
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Track which section is in view
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 200) current = s.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: "0 2rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          background: scrolled ? "rgba(2,4,8,0.85)" : "rgba(2,4,8,0.4)",
          borderBottom: `0.5px solid ${scrolled ? "rgba(0,212,255,0.15)" : "transparent"}`,
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        {/* Logo */}
        <a href="#hero" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "1.15rem",
            letterSpacing: "-0.02em",
            color: "#e8edf5",
          }}>
            TINYIKO<span style={{ color: "#00d4ff" }}>.</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul style={{
          display: "flex",
          gap: "2.5rem",
          listStyle: "none",
        }}
          className="desktop-nav"
        >
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === href.replace("#", "");
            return (
              <li key={label}>
                <a
                  href={href}
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: isActive ? "#00d4ff" : "#6b7a99",
                    transition: "color 0.2s",
                    position: "relative",
                    paddingBottom: "2px",
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.target.style.color = "#e8edf5"; }}
                  onMouseLeave={(e) => { if (!isActive) e.target.style.color = "#6b7a99"; }}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      style={{
                        position: "absolute",
                        bottom: "-2px",
                        left: 0, right: 0,
                        height: "1px",
                        background: "#00d4ff",
                      }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="desktop-nav"
          style={{
            background: "transparent",
            border: "1px solid #00d4ff",
            color: "#00d4ff",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: "0.75rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "0.5rem 1.25rem",
            transition: "all 0.2s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#00d4ff";
            e.currentTarget.style.color = "#000";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#00d4ff";
          }}
        >
          Book Repair
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="mobile-nav"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "5px",
            padding: "0.5rem",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{
                rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                y: menuOpen && i === 0 ? 7 : menuOpen && i === 2 ? -7 : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
              transition={{ duration: 0.2 }}
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#e8edf5",
                transformOrigin: "center",
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(2,4,8,0.97)",
              backdropFilter: "blur(20px)",
              zIndex: 99,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2.5rem",
              padding: "2rem",
            }}
          >
            {NAV_LINKS.map(({ label, href }, idx) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.07, duration: 0.3 }}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  letterSpacing: "-0.02em",
                  color: "#e8edf5",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { e.target.style.color = "#00d4ff"; }}
                onMouseLeave={(e) => { e.target.style.color = "#e8edf5"; }}
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                color: "#25d366",
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "1.2rem",
                marginTop: "1rem",
                letterSpacing: "0.05em",
              }}
            >
              📲 WhatsApp Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
      `}</style>
    </>
  );
}
