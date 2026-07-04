/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#E6F0FF',     // Light background tint blue
          DEFAULT: '#0066FF',   // Primary electric blue from favicon
          medium: '#0052CC',    // Medium blue
          navy: '#002D74',      // Deep navy/royal blue from favicon
          midnight: '#050B1A',  // Premium midnight blue for dark mode background
          card: '#0D172E',      // Premium navy card background for dark mode
        }
      }
    },
  },
  plugins: [],
};
