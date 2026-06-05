import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#C00000",
          black: "#050505",
          grey: "#171717",
          silver: "#D8D8D8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-bebas)", "Impact", "sans-serif"],
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0,0,0,0.45)",
        red: "0 18px 50px rgba(192,0,0,0.28)",
      },
      backgroundImage: {
        carbon:
          "linear-gradient(135deg, rgba(255,255,255,0.055) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,0.035) 25%, transparent 25%)",
      },
    },
  },
  plugins: [],
};

export default config;
