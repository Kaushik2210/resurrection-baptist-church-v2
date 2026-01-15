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
          DEFAULT: '#4393D6', // Light Church Blue
          dark: '#3475be',
        },
        secondary: {
          DEFAULT: '#303030', // Dark Charcoal
          light: '#4d4d4d',
        },
        accent: {
          DEFAULT: '#FDAD00', // Vivid Orange
          light: '#ffbf2a',
        },
        neutral: {
          light: '#F5F5F5', // Light Grey
          DEFAULT: '#E5E5E5',
        },
        cream: '#FFFFFF', // Reset cream to white for this theme
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Montserrat', 'sans-serif'], // Unify fonts
      },
      backgroundImage: {
        'hero-pattern': "url('/hero-bg.jpg')", // Placeholder
      },
    },
  },
  plugins: [],
}
