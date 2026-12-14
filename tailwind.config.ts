import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#0B1F3F", 900: "#14284B", 800: "#1B3560" },
        cyan: { DEFAULT: "#00C2F2", 600: "#0097BF" },
        surface: "#F4F7FA",
        ink: "#172033",
        muted: "#5B6678",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        brand: ["var(--font-montserrat)", "var(--font-inter)", "sans-serif"],
      },
      maxWidth: { page: "1160px" },
      boxShadow: { card: "0 1px 2px rgba(11,31,63,.06), 0 8px 24px rgba(11,31,63,.06)" },
    },
  },
  plugins: [],
};
export default config;
