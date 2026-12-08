import colors from 'tailwindcss/colors.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        keo: {
          surface: colors.white,
          subtle: colors.slate[50],
          border: colors.slate[200],
          control: colors.slate[500],
          ink: colors.slate[900],
          body: colors.slate[700],
          secondary: colors.slate[600],
          accent: colors.blue[800],
          'accent-hover': colors.blue[900],
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
      },
    },
  },
  plugins: [],
};
