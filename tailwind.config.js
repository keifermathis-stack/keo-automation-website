/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        keo: {
          black:   '#0a0a0a',
          deep:    '#111111',
          card:    '#141414',
          border:  '#1e1e1e',
          muted:   '#2a2a2a',
          dim:     '#555555',
          mid:     '#888888',
          light:   '#b8b4ae',
          off:     '#ede8e3',
          white:   '#f7f4f0',
          amber:   '#c8a66a',
          'amber-dim': '#9e7e48',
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
