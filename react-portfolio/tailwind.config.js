/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3EA",
        paper: "#FCFAF5",
        sand: "#E9E0D0",
        ink: "#12211B",
        forest: {
          DEFAULT: "#0F3D2E",
          deep: "#092A20",
          soft: "#1B5340",
        },
        moss: "#5B7565",
        sage: "#A9B8AB",
        clay: {
          DEFAULT: "#9F4E30",
          light: "#D08A6A",
        },
        gold: "#C19A3E",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      opacity: {
        2: "0.02",
        3: "0.03",
        4: "0.04",
        6: "0.06",
        8: "0.08",
        12: "0.12",
        15: "0.15",
        18: "0.18",
        22: "0.22",
        35: "0.35",
        45: "0.45",
        55: "0.55",
        65: "0.65",
        85: "0.85",
        92: "0.92",
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(47, 38, 48, 0.18)",
        lift: "0 28px 70px -30px rgba(47, 38, 48, 0.28)",
        card: "0 2px 0 0 rgba(47, 38, 48, 0.04), 0 18px 44px -28px rgba(47, 38, 48, 0.18)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "ping-slow": {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "75%, 100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        float: "float 7s ease-in-out infinite",
        "fade-in": "fade-in 0.3s ease-out both",
        "fade-up": "fade-up 0.5s ease-out both",
        "ping-slow": "ping-slow 2.4s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};
