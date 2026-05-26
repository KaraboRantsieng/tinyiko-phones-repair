/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ["'Syne'", "sans-serif"],
        dm: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        neon: "#00d4ff",
        neon2: "#7b2fff",
        dark: "#020408",
        card: "#0a0f1a",
        glass: "rgba(255,255,255,0.04)",
      },
      animation: {
        "float": "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "particle": "particle-float linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-ring": {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.05)" },
        },
        "particle-float": {
          "0%": { opacity: "0", transform: "translateY(0)" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.2" },
          "100%": { opacity: "0", transform: "translateY(-100vh)" },
        },
      },
    },
  },
  plugins: [],
};
