import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      colors: {
        wine: {
          50: "#fdf2f4",
          100: "#fce4e8",
          200: "#f9cdd5",
          300: "#f4a5b5",
          400: "#ec7a93",
          500: "#dc4b6e",
          600: "#c4384f",
          700: "#9b223f",
          800: "#7a1a32",
          900: "#5e1528",
          950: "#3a0917",
        },
        gold: {
          50: "#fdf9f0",
          100: "#f8edd4",
          200: "#f0d8a8",
          300: "#e6be72",
          400: "#d4a574",
          500: "#c4945a",
          600: "#b8860b",
        },
        cream: {
          50: "#fefdfb",
          100: "#faf7f2",
          200: "#f5f0e8",
        },
        dark: {
          950: "#0d0608",
          900: "#1a0a10",
          800: "#2d1520",
          700: "#3d1f2e",
          600: "#4d293c",
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out 2s infinite",
        "float-slow": "float 10s ease-in-out 1s infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "slide-up": "slide-up 0.8s ease-out",
        "fade-in": "fade-in 1s ease-out",
        shimmer: "shimmer 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-15px) rotate(2deg)" },
          "66%": { transform: "translateY(-8px) rotate(-1deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        "slide-up": {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
