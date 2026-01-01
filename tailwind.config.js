/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <-- important: enables manual toggling via .dark class
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // Vite scans these files
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5044e5',
        dark: '#0f0f0f',
      },
    },
  },
  plugins: [],
};
