/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        dark: {
          900: '#0B0B0F', // deep background
          800: '#14141A', // cards
          700: '#1F1F2A', // borders/hover
        },
        brand: {
          500: '#6366f1', // indigo
          600: '#4f46e5',
        },
        accent: {
          pink: '#ec4899',
          purple: '#8b5cf6',
          teal: '#14b8a6'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(to right bottom, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.03))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
