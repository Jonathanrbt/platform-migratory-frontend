/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A5F',
          foreground: '#FFFCFA',
        },
        brand: '#1E3A5F',
        success: '#2A9B5C',
        warning: '#C49212',
        error: '#C94045',
        foreground: '#3F3C38',
        muted: '#6B6560',
        border: '#E5E0D8',
        surface: '#FFFCFA',
        ring: '#1E3A5F',
        gray: {
          text: '#3F3C38',
        },
        background: '#F6F4F1',
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Source Serif 4"', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
