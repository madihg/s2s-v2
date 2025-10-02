/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Times New Roman', 'Times', 'serif'],
        'mono': ['Courier New', 'Courier', 'monospace'],
      },
      colors: {
        'retro-black': '#000000',
        'retro-white': '#FFFFFF',
      }
    },
  },
  plugins: [],
};
