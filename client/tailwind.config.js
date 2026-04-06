/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2b6cb0',
        secondary: '#718096',
        accent: '#d69e2e'
      }
    }
  },
  plugins: []
}

