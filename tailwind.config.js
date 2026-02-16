/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1F4FD8',
        success: '#2DBE60',
        warning: '#F5B700',
        error: '#E5484D',
        gray: {
          text: '#4A4A4A',
        },
        background: '#F8F9FB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}