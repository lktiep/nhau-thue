/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gold: { 400: '#FFD700', 500: '#DAA520', 600: '#B8860B' },
        beer: { 50: '#FFF8E1', 100: '#FFECB3', 400: '#FFCA28', 500: '#FFC107' },
      },
    },
  },
  plugins: [],
};
