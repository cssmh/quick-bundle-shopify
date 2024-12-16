/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './assets/**/*.css',
    './public/index.html',
  ],
  theme: {
    extend: {
      utilities: {
        zoom: {
          'zoom-90': { zoom: '0.9' },
          'zoom-80': { zoom: '0.8' },
          'zoom-110': { zoom: '1.1' },
        },
      },
    },
  },
  plugins: [],
};

