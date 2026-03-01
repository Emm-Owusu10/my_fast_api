/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,}"],
  theme: {
    extend: {
      colors: {
        fdcDark: "#0A0F1F",
        fdcBlueDark: "#0F1C3F",
        fdcPrimary: "#1D4ED8",
        fdcAccent: "#00BFFF",
        fdcText: "#F1F5F9",
      },
    },
  },
  plugins: [],
}