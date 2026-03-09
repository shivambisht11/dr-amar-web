/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0e7490', // Medical Blue (Cyan 700)
        secondary: '#ffffff', // White
        accent: '#f3f4f6', // Light Gray (Gray 100)
        dark: '#1f2937', // Dark Gray (Gray 800) for text
        lightBlue: '#e0f2fe', // Very light blue for backgrounds
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'card': '0 10px 30px rgba(14, 116, 144, 0.08)',
      }
    },
  },
  plugins: [],
}
