/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: "#0B0F14",
        surface: "#0F141B",
        electric: "#3B82F6",
        cyan: "#22D3EE",
      },
      // darker/bolder outlines with some opacity
      borderColor: {
        subtle: "rgba(255,255,255,0.18)",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.25)",
      },
      borderRadius: {
        card: "16px",
      },
    },
  },
  plugins: [],
};
