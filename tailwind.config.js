/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': '#F9F6F1',
        'text-primary': '#3a241c',
        'primary': '#744334',
        'secondary': '#e4e4e4',
        'accent': '#b9a284',
      },
      fontFamily: {
        'sans': ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
