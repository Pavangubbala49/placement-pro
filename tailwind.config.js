/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // Deep zinc background
        card: "rgba(24, 24, 27, 0.6)", // Glass card base
        border: "rgba(255, 255, 255, 0.1)", // Sharp white-opacity borders
        neon: {
          emerald: "#10b981", // Success green
          indigo: "#6366f1", // AI base
          violet: "#8b5cf6", // AI accented purple
          amber: "#f59e0b", // Warning warnings
        }
      },
      backdropBlur: {
        xs: "2px",
        md: "12px",
      },
      boxShadow: {
        "glass-inset": "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
        "glass-glow": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        "neon-indigo": "0 0 20px rgba(99, 102, 241, 0.15)",
        "neon-emerald": "0 0 20px rgba(16, 185, 129, 0.15)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      }
    },
  },
  plugins: [],
}
