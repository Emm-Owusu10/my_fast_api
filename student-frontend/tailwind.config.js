/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B1F3A",
        secondary: "#1E3A8A",
        accent: "#00C2FF",
        surface: "#F5F7FA",
        textlight: "#E5E7EB",
      },
    },
  },
  plugins: [],
}