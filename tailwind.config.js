/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#1F4FD8', soft: '#E6ECFD' },
        ink: '#0F1B3D',
        muted: '#4A5468',
        surface: '#F4F6FB',
        line: '#E2E7F3',
        success: { DEFAULT: '#0B7A43', soft: '#E3F5EA' },
        warn: { DEFAULT: '#8A5A00', soft: '#FFF1D6' },
        danger: { DEFAULT: '#B42318', soft: '#FDE7E5' },
      },
    },
  },
  plugins: [],
};
