/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: '#8B0F1A',
          red: '#A31621',
          crimson: '#B91C28',
          dark: '#6E0A13',
          gold: '#F5C431',
          amber: '#E5A913',
          cream: '#FDFBF7',
          blush: '#FAF0F0',
          slate: '#4A4E5A',
          ink: '#1F2430',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        clay: '1.35rem',
        'clay-lg': '1.75rem',
        'clay-xl': '2.25rem',
      },
      boxShadow: {
        clay: '0 10px 25px -5px rgba(139, 15, 26, 0.08), 0 4px 10px -2px rgba(15, 23, 42, 0.05), inset 0 2px 4px rgba(255, 255, 255, 0.9), inset 0 -3px 6px rgba(139, 15, 26, 0.04)',
        'clay-hover': '0 18px 34px -8px rgba(139, 15, 26, 0.14), 0 6px 14px -3px rgba(15, 23, 42, 0.07), inset 0 2px 6px rgba(255, 255, 255, 0.95), inset 0 -4px 8px rgba(139, 15, 26, 0.06)',
        'clay-red': '0 10px 20px -4px rgba(139, 15, 26, 0.35), inset 0 2px 3px rgba(255, 255, 255, 0.28), inset 0 -3px 6px rgba(60, 4, 10, 0.35)',
        'clay-inset': 'inset 0 3px 8px rgba(15, 23, 42, 0.07), inset 0 -2px 4px rgba(255, 255, 255, 0.85)',
      },
    },
  },
  plugins: [],
};
