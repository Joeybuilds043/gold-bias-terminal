import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { terminal: "#090a0c", panel: "#111317", gold: "#d8ad56", muted: "#858995" } } },
  plugins: []
};
export default config;