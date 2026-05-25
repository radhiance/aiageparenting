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
        background: "#FDFBF7",
        card: "#FFFFFF",
        primary: {
          DEFAULT: "#1E1B4B",
          foreground: "#FFFFFF",
        },
        cta: {
          DEFAULT: "#0D9488",
          foreground: "#FFFFFF",
          hover: "#0F766E",
        },
        warning: {
          DEFAULT: "#F59E0B",
          foreground: "#FFFFFF",
        },
        muted: "#F1F5F9",
        "muted-foreground": "#64748B",
        text: {
          DEFAULT: "#1E1B4B",
          muted: "#475569",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
