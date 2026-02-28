/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          800: '#064e3b',
          900: '#064e3b', // Mapping dark emerald to 900 for convenience if needed, or just use 800
          950: '#022c22',
        },
        slate: {
          900: '#0f172a', // Dark Navy
        }
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
