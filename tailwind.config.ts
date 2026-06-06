import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: "#07080c",
          deep: "#07080c",
          text: "#e8eaef",
          gold: "#c9a227",
          goldHi: "#e8cf6a",
          border: "rgba(255,255,255,0.1)",
          muted: "rgba(232,234,239,0.5)",
          card: "rgba(255,255,255,0.05)",
          surface: "rgba(255,255,255,0.06)",
          goldDim: "rgba(201,162,39,0.15)",
        },
      },
      boxShadow: {
        lux: "0 24px 80px rgba(0,0,0,0.55)",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
      },
      keyframes: {
        catalogCardIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "catalog-card-in": "catalogCardIn 0.3s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
