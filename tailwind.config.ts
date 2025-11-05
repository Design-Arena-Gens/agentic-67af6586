import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        swiss: {
          red: "#E30513",
          black: "#000000",
          white: "#FFFFFF",
          gray: {
            50: "#F7F7F8",
            100: "#EEEFF1",
            200: "#DCDDDF",
            300: "#C8CACD",
            400: "#A7AAAE",
            500: "#8A8D92",
            600: "#666A70",
            700: "#4D5158",
            800: "#33363B",
            900: "#1B1D21",
          },
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        subtle: "0 4px 14px rgba(0,0,0,0.08)",
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        subtlePulse: {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        fadeUp: "fadeUp 600ms ease-out both",
        subtlePulse: "subtlePulse 3s ease-in-out infinite",
      },
    },
    fontFamily: {
      sans: ['var(--font-inter)'],
    },
  },
  plugins: [],
};

export default config;
