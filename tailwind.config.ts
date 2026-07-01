import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep navy — primary brand surface
        navy: {
          DEFAULT: "#0e2439",
          950: "#081522",
          900: "#0b1c2e",
          800: "#0e2439",
          700: "#123350",
          600: "#1b4160",
          500: "#25577f",
        },
        // Construction / safety orange — accent
        safety: {
          DEFAULT: "#e2651c",
          light: "#f4842f",
          deep: "#bd5210",
        },
        // Slate — neutral steel greys
        steel: {
          50: "#f6f7f9",
          100: "#eceef1",
          200: "#d8dce2",
          300: "#b6bdc8",
          400: "#8a94a3",
          500: "#647082",
          600: "#4b5566",
          700: "#3a4353",
          800: "#2b323f",
          900: "#1c212b",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(14,36,57,0.04), 0 12px 32px -18px rgba(14,36,57,0.35)",
        lift: "0 20px 45px -22px rgba(14,36,57,0.45)",
      },
      backgroundImage: {
        "grid-steel":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
