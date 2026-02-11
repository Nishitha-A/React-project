/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinemaDark: '#141414',
        cinemaGray: '#2F2F2F',
        cinemaRed: {
          DEFAULT: '#E50914', // Netflix Red
          hover: '#B20710',   // Darker Red on hover
          glow: 'rgba(229, 9, 20, 0.5)'
        }
      }
    },
  },
  plugins: [],
}
