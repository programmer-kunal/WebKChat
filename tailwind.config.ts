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
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#bae0fd",
          300: "#7cc4fb",
          400: "#36a3f6",
          500: "#1a85ed",
          600: "#1967d2",
          700: "#1451a8",
          800: "#164588",
          900: "#163c71",
        },
        navy: {
          800: "#162542",
          900: "#0b132b",
          950: "#060a17",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        tactile: "0 1px 3px rgba(11, 19, 43, 0.05), 0 1px 2px rgba(11, 19, 43, 0.03)",
        "tactile-hover": "0 12px 30px rgba(11, 19, 43, 0.08), 0 4px 10px rgba(11, 19, 43, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
