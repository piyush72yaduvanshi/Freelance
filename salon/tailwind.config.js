/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#070709',
          900: '#0E0E12',
          850: '#15151B',
          800: '#1E1E26',
          750: '#262630',
          700: '#32323E',
          600: '#484857',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7F0D6',
          200: '#EFE0AC',
          300: '#E4CB7C',
          400: '#D7B44C',
          500: '#C59A2C',
          600: '#A47B1E',
          700: '#7E5B17',
          800: '#5E4314',
        },
        ivory: {
          50: '#FCFBF9',
          100: '#F7F4EE',
          200: '#EFEAE0',
          300: '#E2DACB',
          400: '#C7BBB',
        },
        sand: '#E9E2D5',
        champagne: '#DFCA9E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Cinzel"', 'serif'],
      },
      boxShadow: {
        'luxury': '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(197, 154, 44, 0.08)',
        'gold-glow': '0 0 25px rgba(215, 180, 76, 0.25)',
        'card-dark': '0 10px 30px -10px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5ECCF 0%, #D8B244 50%, #A77D1C 100%)',
        'dark-gradient': 'linear-gradient(180deg, #121215 0%, #070709 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(26,26,34,0.7) 0%, rgba(14,14,18,0.9) 100%)',
      }
    },
  },
  plugins: [],
}
