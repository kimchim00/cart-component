/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'baloo-bhaijaan': ['var(--font-baloo-bhaijaan)', 'sans-serif'],
        'vazirmatn': ['var(--font-vazirmatn)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
