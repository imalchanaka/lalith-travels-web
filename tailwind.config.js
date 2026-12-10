/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#faf7f2',
          100: '#f4eee3',
          200: '#e8dcc6',
          300: '#d8c5a2',
        },
        ocean: {
          50: '#eef7f6',
          100: '#d7ecea',
          200: '#b0d9d5',
          300: '#7fbfbb',
          400: '#4d9f9e',
          500: '#2f8284',
          600: '#25686b',
          700: '#205459',
          800: '#1d444a',
          900: '#1b393e',
          950: '#0e262b',
        },
        spice: {
          400: '#f2a541',
          500: '#e88b1f',
          600: '#c96f12',
        },
        leaf: {
          400: '#5fb069',
          500: '#3f9152',
          600: '#2f7340',
        },
        night: '#0e2226',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
