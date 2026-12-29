import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      ink: "#14213d", brand: "#4f46e5", mint: "#dff7ef",
      paper: "#f7f8fc", muted: "#667085"
    },
    boxShadow: { soft: "0 12px 40px rgba(20, 33, 61, .07)" }
  }},
  plugins: []
};
export default config;