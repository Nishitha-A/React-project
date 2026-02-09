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
        cinemaGold: {
          DEFAULT: '#FFE600', // Electric Yellow (New)
          hover: '#FFD700',   // Slightly darker/richer on hover
          glow: 'rgba(255, 230, 0, 0.5)'
        }
      }
    },
  },
  plugins: [],
}
