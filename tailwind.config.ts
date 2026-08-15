import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3EA",
        paper: "#FBF8F2",
        ink: "#2A2E26",
        forest: {
          DEFAULT: "#2F3B2A",
          light: "#4B5C43",
          dark: "#1E2619",
        },
        sage: "#8A9A7E",
        brass: {
          DEFAULT: "#B08D53",
          light: "#D3B683",
        },
      },
      fontFamily: {
        display: ["var(--font-marcellus)", "serif"],
        script: ["var(--font-parisienne)", "cursive"],
        body: ["var(--font-jost)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "gold-shimmer":
          "linear-gradient(110deg, #B08D53 30%, #F1DDAF 45%, #B08D53 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
