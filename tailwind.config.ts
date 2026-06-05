import type { Config } from "tailwindcss";

/**
 * Hogaan brand tokens. Gold (#B7791F) is reserved: it may appear ONLY as the
 * missing-data flag accent and section-kicker color — never as a large surface.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1F3A5F",
        "navy-deep": "#162B47",
        blue: "#3B82C4",
        sky: "#CADCFC",
        ice: "#EAF1FB",
        ink: "#1F2933",
        slate: "#44556B",
        gold: "#B7791F",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      minHeight: {
        tap: "44px",
      },
      minWidth: {
        tap: "44px",
      },
    },
  },
  plugins: [],
};

export default config;
