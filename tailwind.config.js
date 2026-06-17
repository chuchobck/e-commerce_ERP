/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          50: "#e9f7f1",
          100: "#c5ebdc",
          200: "#8fd9bf",
          400: "#23ab7e",
          500: "#129068",
          600: "#0d7152",
          700: "#0a5942",
        },
        ink: "#14130f",
        bone: "#faf8f3",
        sand: "#efece3",
        line: "#e6e2d7",
      },
      borderRadius: { DEFAULT: "10px", lg: "16px", xl: "22px", "2xl": "28px" },
      boxShadow: {
        card: "0 1px 2px rgba(20,19,15,.04), 0 8px 24px -12px rgba(20,19,15,.12)",
        pop: "0 12px 40px -8px rgba(20,19,15,.18)",
      },
    },
  },
  plugins: [],
};
