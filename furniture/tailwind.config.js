/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        linen: '#FAF7F2',
        sand: '#EFE9DF',
        walnut: '#231F1D',
        espresso: '#3B2F2A',
        terracotta: '#B46A3C',
        brass: '#9A7648',
      }
    }
  },
  plugins: []
};
