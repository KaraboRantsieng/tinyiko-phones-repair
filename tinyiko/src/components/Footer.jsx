// Footer.jsx — Site footer with links and branding

import React from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer style={{
      background: "#020408",
      borderTop: "1px solid rgba(0,212,255,0.08)",
      padding: "3.5rem 2rem 2rem",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Top row */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "2rem",
          marginBottom: "2.5rem",
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "1.5rem",
              letterSpacing: "-0.02em",
              marginBottom: "0.5rem",
            }}>
              TINYIKO<span style={{ color: "#00d4ff" }}>.</span>
            </div>
            <p style={{ color: "#6b7a99", fontSize: "0.8rem", lineHeight: 1.6, maxWidth: "260px" }}>
              Premium phone repairs at Mandela Square, Sebokeng. Fast, reliable, transparent.
            </p>
          </div>

          {/* Nav */}
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem 2rem", listStyle: "none" }}>
            {LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  style={{
                    color: "#6b7a99",
                    fontSize: "0.8rem",
                    textDecoration: "none",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { e.target.style.color = "#00d4ff"; }}
                  onMouseLeave={(e) => { e.target.style.color = "#6b7a99"; }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* WA button */}
          <a
            href="https://wa.me/27659613046"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(37,211,102,0.08)",
              border: "1px solid rgba(37,211,102,0.3)",
              color: "#25d366",
              fontSize: "0.78rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "0.6rem 1.2rem",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(37,211,102,0.14)";
              e.currentTarget.style.borderColor = "#25d366";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(37,211,102,0.08)";
              e.currentTarget.style.borderColor = "rgba(37,211,102,0.3)";
            }}
          >
            📲 WhatsApp Us
          </a>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(0,212,255,0.07)", marginBottom: "1.5rem" }} />

        {/* Bottom */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <p style={{ color: "#6b7a99", fontSize: "0.72rem" }}>
            © {new Date().getFullYear()} Tinyiko Phones Repair. All rights reserved.
          </p>
          <p style={{ color: "rgba(107,122,153,0.4)", fontSize: "0.7rem" }}>
            Mandela Square · Sebokeng · +27 65 961 3046
          </p>
        </div>
      </div>
    </footer>
  );
}
