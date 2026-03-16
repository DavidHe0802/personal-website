/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F7F5F0",
          warm: "#F0EDE6",
          cream: "#FAF8F4",
        },
        slate: {
          zen: "#5C6B73",
          soft: "#7D8A91",
          mute: "#9CA8B0",
          light: "#C5CDD3",
        },
        accent: {
          sage: "#8B9F82",
          stone: "#A89F91",
          clay: "#B8A99A",
          ink: "#2D3436",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(45, 52, 54, 0.06), 0 8px 48px -8px rgba(45, 52, 54, 0.04)",
        glass: "0 8px 32px rgba(45, 52, 54, 0.06)",
        inner: "inset 0 1px 0 0 rgba(255,255,255,0.4)",
      },
      backdropBlur: {
        glass: "12px",
      },
      animation: {
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "fade-in": "fade-in 0.6s ease-out forwards",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
