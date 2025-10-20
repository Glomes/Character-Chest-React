// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
      
        serif: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
       
        garamond: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
}
