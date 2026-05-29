/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand:   { DEFAULT: '#A25E47', dark: '#7a4434', light: '#c98a72' },
        ink:     '#1A1A1A',
        charcoal:'#464646',
        muted:   '#A6A4A5',
        cream:   '#FCFCFC',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 6px 24px -10px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
};
