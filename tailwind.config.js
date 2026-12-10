/** @type {import('tailwindcss').Config} */

// Design tokens for the lime + black fintech identity.
// Semantic names (brand/ink/muted/...) are kept so existing screens inherit the
// new palette automatically; raw tokens (lime/black/card) are available too.
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary — electric lime
        brand: { DEFAULT: '#B6E000', dark: '#8EAF00', soft: '#F1F7D2' },
        lime: { DEFAULT: '#B6E000', dark: '#8EAF00', soft: '#F1F7D2' },
        // Neutrals
        ink: '#111111',
        black: '#111111',
        muted: '#777777',
        surface: '#EBEBEB',
        card: '#FFFFFF',
        line: '#E0E0E0',
        // Status
        success: { DEFAULT: '#84A900', soft: '#EDF4D3' },
        warn: { DEFAULT: '#8A5A00', soft: '#FFF1D6' },
        danger: { DEFAULT: '#DC4545', soft: '#FCE9E9' },
      },
    },
  },
  plugins: [],
};
