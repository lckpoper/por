/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "porsche-red": "#d5001c",
        "porsche-silver": "#c7c7c7",
        "porsche-carbon": "#0b0b0d",
        "porsche-ice": "#f6f6f8",
        "porsche-night": "#111118"
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "radial-lux": "radial-gradient(120% 120% at 50% 0%, rgba(213, 0, 28, 0.35), rgba(10, 10, 12, 0.8))",
        "radial-silver": "radial-gradient(120% 120% at 50% 0%, rgba(199, 199, 199, 0.45), rgba(246, 246, 248, 0.92))"
      },
      boxShadow: {
        glow: "0 0 40px rgba(213, 0, 28, 0.35)",
        glass: "0 20px 60px rgba(10, 10, 12, 0.55)"
      },
      letterSpacing: {
        wide: ".35em"
      }
    }
  },
  plugins: []
};
