/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif']
      },
      colors: {
        ink: {
          950: '#0B0D12',
          900: '#12151C',
          800: '#191D27',
          700: '#232837',
          600: '#323A4D'
        },
        haze: {
          400: '#8B93A7',
          300: '#AEB4C4',
          200: '#D3D7E0'
        },
        lens: {
          500: '#6C5CE7',
          400: '#8579EF',
          300: '#A79CF4'
        },
        clay: {
          500: '#FF7A59'
        }
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,13,18,0.06), 0 8px 24px rgba(11,13,18,0.06)'
      }
    }
  },
  plugins: []
}
