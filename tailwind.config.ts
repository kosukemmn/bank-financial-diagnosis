import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0f2742",
        bank: "#1d4ed8",
        bankDark: "#0f2742",
        bankLight: "#eff6ff",
        ink: "#0f172a",
        muted: "#64748b",
        gold: "#b7791f",
        paper: "#f8fafc"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 32, 51, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
