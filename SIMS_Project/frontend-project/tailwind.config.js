/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1a1a1a',
        graphite: '#3a3633',
        rust: '#b85c3a',
        'rust-light': 'rgba(184,92,58,0.35)',
        ember: '#d97a4a',
        peach: '#f5d4b8',
        cream: '#fdf6ee',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 14px 0 rgba(0,0,0,0.08)',
        'card-hover': '0 8px 28px 0 rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
