/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          dark: "#0a0a12",
          darkcard: "#12121c",
          light: "#ffffff",
          lightcard: "#f7f7fb",
        },
        brand: {
          purple: "#8b5cf6",
          pink: "#ec4899",
          blue: "#3b82f6",
        },
      },
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #8b5cf6 0%, #ec4899 55%, #3b82f6 100%)",
      },
      boxShadow: {
        glow: "0 0 60px 10px rgba(139, 92, 246, 0.25)",
      },
      animation: {
        "spin-slow": "spin 18s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};