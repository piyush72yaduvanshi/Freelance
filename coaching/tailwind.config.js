/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060d1d',
          900: '#0B1528',
          800: '#112240',
          700: '#1B3563',
          600: '#264B8C',
          500: '#3566BE',
        },
        brand: {
          blue: '#1E40AF',
          primary: '#2563EB',
          light: '#3B82F6',
          sky: '#60A5FA',
          ice: '#EFF6FF',
        },
        accent: {
          amber: '#F59E0B',
          gold: '#D97706',
          yellow: '#FBBF24',
          emerald: '#10B981',
          coral: '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(37, 99, 235, 0.25)',
        'glow-amber': '0 0 25px -5px rgba(245, 158, 11, 0.3)',
        'card': '0 4px 20px -2px rgba(11, 21, 40, 0.06), 0 2px 6px -1px rgba(11, 21, 40, 0.04)',
        'card-hover': '0 16px 32px -4px rgba(11, 21, 40, 0.12), 0 4px 12px -2px rgba(11, 21, 40, 0.06)',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      }
    },
  },
  plugins: [],
}
