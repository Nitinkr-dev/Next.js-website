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
        white: "#FFFFFF",
        yellow: {
          50: "#fff9e6",
          100: "#fff3cc",
          DEFAULT: "#FFD66B",
        },
        primary: "#0A1F44", // primary text color (kept dark for contrast)
        primaryDark: "#081633",
        accent: "#FFD66B",
        // lighter background palette
        muted: "#F6F9FF", // very light blue background for sections
        border: "#E9EEF8",
        // legacy aliases used across the codebase
        secondary: "#FFD66B",
        navy: "#0A1F44",
        navyDark: "#081633",
        navyLight: "#EAF2FF", // soft navy-tinted background
        brandYellow: "#FFD66B",
      },
      keyframes: {
        floatY: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 0 rgba(255,215,0,0)' },
          '50%': { boxShadow: '0 8px 30px rgba(255,215,0,0.12)' },
          '100%': { boxShadow: '0 0 0 rgba(255,215,0,0)' },
        },
      },
      animation: {
        'float-y': 'floatY 6s ease-in-out infinite',
        'glow-pulse': 'glow 1.8s ease-in-out infinite',
      },
      fontFamily: {
        display: ["var(--font-rajdhani)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
