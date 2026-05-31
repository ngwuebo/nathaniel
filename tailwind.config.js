/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A',
        sky: '#38BDF8',
        baby: '#7DD3FC',
        softBlue: '#60A5FA',
        ice: '#BAE6FD',
        lightGray: '#F8FAFC',
        borderGray: '#E2E8F0',
        muted: '#64748B',
        alert: '#DC2626'
      }
    }
  },
  plugins: []
}
