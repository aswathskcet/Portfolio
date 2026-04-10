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
        background: "var(--background)",
        surface: "var(--surface)",
        ink: {
          DEFAULT: "var(--ink)",
          secondary: "var(--ink2)",
          tertiary: "var(--ink3)",
        },
        border: "var(--border)",
        accent: "var(--accent)",
        navy: "#1A237E",
        green: "#1B5E20",
        teal: "#00695C",
      },
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
      }
    },
  },
  plugins: [],
};
export default config;
