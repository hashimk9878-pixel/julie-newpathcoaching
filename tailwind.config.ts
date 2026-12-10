import type { Config } from "tailwindcss";

// Brand colours from the A New Path palette, available as Tailwind utilities (bg-teal, text-ocean, ...).
// Preflight is off so the hand-built brand styles in src/styles/brand.css render exactly as designed.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        teal: "#3B9AA0",
        ocean: "#235B60",
        terracotta: "#D68C72",
        honey: "#E9C985",
        sand: "#E7DED2",
        ivory: "#F8F5EF",
        charcoal: "#263D3E",
        "charcoal-strong": "#16292A",
        muted: "#4F6162",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Garamond", "Georgia", "serif"],
        sans: ["Nunito Sans", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
