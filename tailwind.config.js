/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ria-orange': '#ff6600',
        'ria-blue': '#0066cc',
        'ria-dark': '#1a1a1a',
        'ria-gray': '#f5f5f5',
        'ria-border': '#e0e0e0',
        'ria-text': '#333333',
        'ria-green': '#00cc66'
      },
      fontFamily: {
        'sans': ['Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}