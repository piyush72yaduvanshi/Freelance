/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        iron: {
          950: '#07080A',
          900: '#0C0E12',
          850: '#11141B',
          800: '#161A24',
          750: '#1D2230',
          700: '#262D3E',
          600: '#38435C',
          500: '#52607F',
          400: '#7E8CA8',
          300: '#ACB8CF',
          200: '#D5DCF0',
          100: '#EDF1FA',
        },
        gold: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        crimson: {
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        volt: {
          400: '#A3E635',
          500: '#84CC16',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Oswald"', '"Bebas Neue"', 'sans-serif'],
        accent: ['"Syne"', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-slow': 'glow 4s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(245, 158, 11, 0.2))' },
          '100%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(245, 158, 11, 0.5))' },
        }
      }
    },
  },
  plugins: [],
}
