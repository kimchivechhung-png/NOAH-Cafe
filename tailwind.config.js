/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B6F47',
        'primary-dark': '#6B5437',
        cream: '#F5F1E8',
        charcoal: '#2C2C2C',
        terracotta: '#D97757',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
