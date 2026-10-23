/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101413',
        paper: '#f6f5f0',
        sage: '#b6d8c0',
        coral: '#f47d63',
        moss: '#385448',
      },
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui'],
        display: ['Syne', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        card: '0 2px 0 rgba(16,20,19,.08), 0 18px 45px rgba(33,46,40,.08)',
      },
    },
  },
  plugins: [],
}
