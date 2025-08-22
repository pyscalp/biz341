/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#005B96', // A strong, academic blue
        'secondary': '#0191C8', // A brighter, secondary blue
        'accent': '#FDC400', // A vibrant yellow for accents
        'light': '#F8F9FA',
        'dark': '#343A40',
      },
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}