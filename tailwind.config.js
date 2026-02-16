/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        surface: '#0b1120',
        panel: '#111827',
        electric: '#6366f1',
        secondary: '#ec4899',
        accent: '#10b981',
        slate: {
          200: '#dbe6ff',
          300: '#b1c4ff',
          400: '#879fff',
          700: '#3f4ab4',
          900: '#0b1224',
          950: '#050b16',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(87, 167, 255, 0.32), 0 20px 65px rgba(12, 87, 176, 0.35)',
      },
      backgroundImage: {
        'mesh-radial':
          'radial-gradient(circle at 8% 8%, rgba(32, 246, 210, 0.33), transparent 32%), radial-gradient(circle at 84% 12%, rgba(255, 93, 177, 0.28), transparent 34%), radial-gradient(circle at 56% 88%, rgba(87, 167, 255, 0.28), transparent 34%)',
      },
    },
  },
  plugins: [],
};
