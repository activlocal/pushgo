/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Pacifico', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        green:  { DEFAULT: '#1db954', dark: '#0f7a3a', light: '#43e97b' },
        mango:  { DEFAULT: '#ffc107', dark: '#ff9800' },
        coral:  { DEFAULT: '#ff6b6b', dark: '#ee5a24' },
        lagon:  { DEFAULT: '#00b4d8', dark: '#0077b6' },
      },
      animation: {
        'spin-slow':   'spin 3s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
        'fade-in':     'fadeIn .4s ease forwards',
        'slide-up':    'slideUp .4s ease forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },              to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
