/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zee5-purple': '#8230C6',
        'zee5-dark': '#0F0617',
        'zee5-gray': '#545057',
        'zee5-light-gray': '#D5D5D5',
        'zee5-text': '#9185A3',
      },
      fontFamily: {
        'zee5': ['NotoSansRegular', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
