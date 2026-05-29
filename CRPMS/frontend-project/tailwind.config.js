/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink:"#1a1a1a",
        graphite: "#3a3633",
        rust:     "#b85c3a",
        ember:    "#d97a4a",
        peach:    "#f5d4b8",
        cream:    "#fdf6ee",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body:    ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
