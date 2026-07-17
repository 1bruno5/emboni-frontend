/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#17130F',
          50: '#F5F3F1',
          100: '#E8E4E0',
          200: '#C9C1BA',
          400: '#786C60',
          600: '#3A322B',
          800: '#221C16',
          900: '#17130F',
        },
        ember: {
          DEFAULT: '#E8622C',
          50: '#FDF1EA',
          100: '#FBDFCE',
          300: '#F0A57C',
          500: '#E8622C',
          600: '#CC4C1A',
          700: '#A63C14',
        },
        cream: {
          DEFAULT: '#FAF5EE',
          100: '#FFFDFB',
          200: '#F3ECE1',
        },
        stone: {
          DEFAULT: '#8A8078',
          300: '#B8AFA6',
          500: '#8A8078',
          700: '#5B534B',
        },
        plate: {
          yellow: '#F2C230',
          black: '#141210',
        },
        signal: '#2F8F5B',
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      fontWeight: {
        800: '800',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}

