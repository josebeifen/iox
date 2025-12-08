/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          wine: '#b43340',
          brown: '#3E2B26',
          gold: '#D4B06A',
          bg: '#F5F7FA',
          textMain: '#1A1A1A',
          textSub: '#999999',
          input: '#FFFFFF',
        }
      },
      boxShadow: {
        'card': '0 8px 30px rgba(0, 0, 0, 0.08)',
        'float': '0 14px 35px -10px rgba(180, 51, 64, 0.35)',
        'input': '0 1px 3px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}
