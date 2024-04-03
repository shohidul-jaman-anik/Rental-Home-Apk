/** @type {import('tailwindcss').Config} */
module.exports = {
  // mode: 'jit', // Enable JIT mode
  // purge: [
  //   "./App.{js,jsx,ts,tsx}",
  //   "./Component/**/*.{js,jsx,ts,tsx}",
  // ],
  content: ["./App.{js,jsx,ts,tsx}", "./<custom directory>/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#000000',
        'bg-secondary': '#FFFFFF',
        'bg-accent': '#F7F7F7',
      },
      spacing: {
        'container': '15px',
      },
      fontFamily: {
        custom: ['Gotham', 'sans-serif'],
      },
      textColor: {
        'text-primary': '#000000',
        'text-secondary': '#FFFFFF',
      },
    },
  },
  plugins: [],
}

