/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'edu-primary':   '#FFD700',     
        'edu-green':     '#22C55E',
        'edu-dark':      '#1E293B',
        'edu-gray':      '#64748B',
        'edu-light':     '#F8FAFC',
      },
      fontFamily: {
        heading: ['"Poppins"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}