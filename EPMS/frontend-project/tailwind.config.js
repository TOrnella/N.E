/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        loft: {
          bg: "#1a1a1a",
          surface: "#3a3633",
          card: "#3a3633",
          line: "rgba(184,92,58,0.35)",
          muted: "#f5d4b8",
          text: "#fdf6ee",
          accent: "#b85c3a",
          accentHover: "#d97a4a",
          dark: "#1a1a1a",
          black: "#000000",
        },
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        loft: "0 10px 30px -10px rgba(184,92,58,0.35)",
      },
    },
  },
  plugins: [],
};
