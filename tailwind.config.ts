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
        lab: {
          bg: "#070B11",
          panel: "#111827",
          card: "#16202B",

          border: "#1E293B",

          cyan: "#06B6D4",
          cyanLight: "#67E8F9",

          amber: "#F8BF24",

          success: "#22C55E",

          white: "#E5E7EB",
          muted: "#94A3B8",
          mutedDark: "#64748B",
        },
      },

      boxShadow: {
        cyanGlow: "0 0 40px rgba(6, 182, 212, 0.08)",

        cyanGlowStrong: "0 0 60px rgba(6, 182, 212, 0.14)",

        amberGlow: "0 0 40px rgba(248, 191, 36, 0.08)",
      },

      backgroundImage: {
        cyanGradient: "linear-gradient(135deg, #06B6D4 0%, #67E8F9 100%)",

        darkGradient: "linear-gradient(135deg, #111827 0%, #16202B 100%)",

        cyanAmbient:
          "radial-gradient(circle at 70% 10%, rgba(6, 182, 212, 0.08), transparent 32rem)",
      },

      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },

  plugins: [],
};

export default config;
