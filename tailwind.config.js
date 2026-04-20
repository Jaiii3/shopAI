/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#1C1B1F',
        secondary: '#E9E9E7',
        white: '#ffffff',
      },
      fontFamily: {
        fellix: ['Fellix_400Regular'],
        sans: ['Fellix_400Regular'],
      }
    },
  },
  plugins: [],
}