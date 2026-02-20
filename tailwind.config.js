
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game-primary': '#FF5733',
        'gmame-accent': '#33FF57',
      },
    },
  },
  plugins: [],
}