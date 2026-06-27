import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Royal blue family (from the trophy logo)
        royal: {
          50: "#eef3ff",
          100: "#dbe5ff",
          200: "#bccfff",
          300: "#8eacff",
          400: "#5a7dff",
          500: "#3654f0",
          600: "#2138d6",
          700: "#1b2cb0",
          800: "#1a2a8f",
          900: "#14246b",
          950: "#0c163f",
        },
        // Gold / trophy
        gold: {
          50: "#fffaeb",
          100: "#fff0c6",
          200: "#ffe088",
          300: "#ffc944",
          400: "#fab923",
          500: "#e89c0c",
          600: "#c97606",
          700: "#a75409",
          800: "#88420f",
          900: "#73370f",
        },
        ink: "#0a1130",
        navy: "#0c163f",
      },
      fontFamily: {
        display: ["var(--font-display)", "Sora", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(250,185,35,0.4), 0 8px 40px -8px rgba(250,185,35,0.45)",
        card: "0 10px 40px -12px rgba(12,22,63,0.25)",
        lift: "0 24px 60px -20px rgba(12,22,63,0.45)",
      },
      backgroundImage: {
        "royal-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "gold-sheen":
          "linear-gradient(110deg, #fab923 0%, #ffd75e 45%, #c97606 100%)",
        "royal-fade":
          "radial-gradient(120% 120% at 50% 0%, #1b2cb0 0%, #14246b 45%, #0c163f 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(239,68,68,0.7)" },
          "70%": { boxShadow: "0 0 0 12px rgba(239,68,68,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(239,68,68,0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-ring": "pulse-ring 1.8s cubic-bezier(0.66,0,0,1) infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
