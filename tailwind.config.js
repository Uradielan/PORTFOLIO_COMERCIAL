/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        sage: {
          50: '#f2f6f2',
          100: '#e5ede6',
          500: '#73917c',
          700: '#4c6955',
        },
      },
    },
  },
  plugins: [],
};
