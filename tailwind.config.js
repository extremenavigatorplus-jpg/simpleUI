/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fdfaf4',
          100: '#f8f1e3',
          200: '#efe0c4',
          300: '#e3cca0',
          400: '#d4b277',
          500: '#c69855',
          600: '#b3804a',
          700: '#91663d',
          800: '#745236',
          900: '#5e4430',
        },
        ocean: {
          50: '#eefcfb',
          100: '#d3f7f4',
          200: '#aceeeb',
          300: '#73ddd9',
          400: '#38c2bf',
          500: '#1ea3a0',
          600: '#168584',
          700: '#156b6b',
          800: '#175657',
          900: '#174848',
          950: '#08292b',
        },
        coral: {
          50: '#fff4f0',
          100: '#ffe3d8',
          200: '#ffc5b0',
          300: '#ff9d80',
          400: '#ff6e4d',
          500: '#ff4d26',
          600: '#f03316',
          700: '#c72511',
          800: '#9e2114',
          900: '#7f2014',
        },
        charcoal: {
          50: '#f7f7f6',
          100: '#e8e8e5',
          200: '#d1d1cd',
          300: '#b0b0a9',
          400: '#8a8a80',
          500: '#6e6e63',
          600: '#57574e',
          700: '#46463e',
          800: '#3a3a33',
          900: '#1f1f1b',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
