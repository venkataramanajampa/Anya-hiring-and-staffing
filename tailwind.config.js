/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0ea5e9',
          dark: '#0b78a8',
        }
      },
      boxShadow: {
        smooth: '0 10px 25px -10px rgba(0,0,0,0.25)'
      },
      container: { center: true, padding: '1rem' }
    },
  },
  plugins: [],
}
