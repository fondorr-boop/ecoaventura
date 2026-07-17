/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2DD4BF',
          dark: '#14B8A6',
          light: '#5EEAD4',
        },
        app: {
          bg: 'var(--app-bg)',
          card: 'var(--app-card)',
          border: 'var(--app-border)',
          text: 'var(--app-text)',
          muted: 'var(--app-muted)',
          slate: 'var(--app-slate)',
        },
        dark: {
          bg: '#0B1120',
          card: '#111827',
          border: '#1E293B',
          muted: '#94A3B8',
          slate: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
