/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9f0",
          100: "#dcf2dc",
          200: "#bce5bc",
          300: "#8dd18d",
          400: "#5bb85b",
          500: "#2D5A27",
          600: "#244a20",
          700: "#1d3a1a",
          800: "#162d14",
          900: "#0f200e",
        },
        secondary: {
          50: "#fef7f0",
          100: "#fdeee0",
          200: "#fbd9c1",
          300: "#f8c19e",
          400: "#F4A261",
          500: "#f18c3a",
          600: "#e6731f",
          700: "#d15a0a",
          800: "#b0480b",
          900: "#8f3a0f",
        },
        accent: {
          50: "#fef2f1",
          100: "#fde5e2",
          200: "#fbd0cb",
          300: "#f7b1a8",
          400: "#E76F51",
          500: "#e55a3a",
          600: "#d73a1a",
          700: "#b52d15",
          800: "#922618",
          900: "#772218",
        },
        neutral: {
          light: "#F8F9FA",
          dark: "#2C3E50",
        },
        success: "#27AE60",
        border: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "bounce-gentle": "bounceGentle 2s infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInLeft: {
          "0%": { transform: "translateX(-20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/images/hero-bg.jpg')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
