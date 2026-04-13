/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: "#ff003c",
          dark: "#050505",
        },
        dark: "#050505",
      },
      fontSize: {
        base: "16px",
        lg: "18px",
        xl: "20px",
      },
      spacing: {
        base: "1rem",
      },
    },
  },
  plugins: [],
}
