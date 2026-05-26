// Contact.jsx — Contact section with location info and WhatsApp CTA

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const WA_NUMBER = "27659613046";

const INFO = [
  {
    icon: "📍",
    label: "Location",
    value: "Mandela Square, Sebokeng\nGauteng, South Africa",
    link: null,
  },
  {
    icon: "📲",
    label: "WhatsApp / Call",
    value: "+27 65 961 3046",
    link: `https://wa.me/${WA_NUMBER}`,
  },
  {
    icon: "🕐",
    label: "Business Hours",
    value: "Mon – Sat: 08:00 – 18:00\nSunday: 09:00 – 15:00",
    link: null,
  },
  {
    icon: "⚡",
    label: "Response Time",
    value: "WhatsApp replies within 15 minutes",
    link: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, #040810 0%, #020408 100%)" }}>
      <div ref={ref} style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "0.75rem" }}
        >
          Get In Touch
        </motion.p>

        <motion.h2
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
          Book Your <span style={{ color: "#00d4ff" }}>Repair</span> Today.
        </motion.h2>

        <div style={{ display: "flex", gap: "4rem", alignItems: "flex-start", flexWrap: "wrap" }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ flex: 1, minWidth: 280 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2rem" }}>
              {INFO.map(({ icon, label, value, link }) => (
                <div key={label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{
                    width: "42px",
                    height: "42px",
                    background: "rgba(0,212,255,0.07)",
                    border: "1px solid rgba(0,212,255,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    flexShrink: 0,
                  }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#6b7a99",
                      marginBottom: "0.3rem",
                    }}>
                      {label}
                    </div>
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" style={{
                        fontSize: "0.9rem",
                        color: "#00d4ff",
                        whiteSpace: "pre-line",
                        textDecoration: "none",
                      }}>
                        {value}
                      </a>
                    ) : (
                      <div style={{ fontSize: "0.9rem", color: "#e8edf5", whiteSpace: "pre-line" }}>
                        {value}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              border: "1px solid rgba(0,212,255,0.12)",
              overflow: "hidden",
              height: "220px",
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3566.2!2d27.8569!3d-26.5648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95a8a5eace4ccd%3A0x2f571246e5747a97!2sMandela%20Square%2C%20Sebokeng!5e0!3m2!1sen!2sza!4v1700000000"
                width="100%"
                height="220"
                style={{
                  border: "none",
                  display: "block",
                  filter: "grayscale(1) invert(1) brightness(0.65) contrast(1.2) hue-rotate(160deg)",
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tinyiko Phones Repair Location — Mandela Square, Sebokeng"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ flex: 1, minWidth: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem" }}
          >
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "1.2rem 2.5rem",
                background: "#00d4ff",
                color: "#000",
                fontWeight: 700,
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.2rem",
                borderRadius: "8px",
                textDecoration: "none",
                boxShadow: "0 2px 12px 0 rgba(0,212,255,0.08)",
                marginTop: "2rem",
                marginBottom: "1rem",
              }}
            >
              <span role="img" aria-label="WhatsApp" style={{ marginRight: 8 }}>🟢</span>
              WhatsApp for a Quotation
            </a>

            <div style={{ color: "#6b7a99", fontSize: "0.95rem", textAlign: "center" }}>
              Quick replies during business hours. No forms, just WhatsApp us directly for a quote or booking.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
