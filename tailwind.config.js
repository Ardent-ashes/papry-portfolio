/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#fdf6f0',
        blush: '#f2c4c4',
        'blush-light': '#fce8e8',
        'blush-deep': '#e8a0a0',
        rose: '#b8545c',
        brown: '#7a4f4f',
        warm: '#8a5252',
        muted: '#6b4646',
        card: '#fff9f7',
        border: '#f0d8d8',
        peach: '#faebd7',
        sage: '#c8d8c0',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        nunito: ['Nunito', 'sans-serif'],
        dancing: ['Dancing Script', 'cursive'],
      },
    },
  },
  plugins: [],
}
