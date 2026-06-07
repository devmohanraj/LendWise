/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: "#2563eb",
        brand: "#0f172a",
        ink: "#0b1220",
        line: "#e5e7eb",
        muted: "#6b7280",
      },
      boxShadow: {
        soft: "0 18px 55px rgb(15 23 42 / 0.08)",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
