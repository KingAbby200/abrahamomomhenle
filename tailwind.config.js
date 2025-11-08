// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0aff0a',
        bg: 'var(--bg)',
        text: 'var(--text)',
        card: 'var(--card-bg)',
        border: 'var(--card-border)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px #0aff0a' },
          '100%': { boxShadow: '0 0 40px #0aff0a, 0 0 60px #0aff0a' },
        },
      },
    },
  },
  plugins: [],
};