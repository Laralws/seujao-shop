/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores oficiais do Seu Jão para usar no sistema
        'seujao-blue': '#1e3a8a',   // blue-900
        'seujao-orange': '#f97316', // orange-500
      }
    },
  },
  plugins: [],
}