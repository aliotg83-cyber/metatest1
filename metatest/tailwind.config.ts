import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#F5C400",
          "yellow-dark": "#D4A900",
          "yellow-light": "#FFF3B0",
          black: "#111111",
          "gray-dark": "#1C1C1C",
          "gray-mid": "#2A2A2A",
          gray: "#3D3D3D",
          "gray-light": "#F5F5F5",
          border: "#E5E5E5",
          "text-secondary": "#6B6B6B",
        },
      },
      fontFamily: {
        sans: ["Vazirmatn", "IRANSans", "Tahoma", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
