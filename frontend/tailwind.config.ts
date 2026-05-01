import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        agricole: "#1f7a3a",
        feuille: "#2f9e44",
        sable: "#f3ead7",
        mil: "#f8f4ea",
        orange: "#f28c28",
        encre: "#172118"
      }
    }
  },
  plugins: []
};

export default config;

