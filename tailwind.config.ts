import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "staff-gradient": "linear-gradient(to bottom, #03142C, #031C49)",
        "complex-gradient":
          "linear-gradient(160deg, #000715 5%, #00297B 40%, #005E9B 60%)",
        "future-gradient": "linear-gradient(to right, #02183E, #032A64)",
        "card-gradient": "linear-gradient(to top, #134CB3, #08214D)",
        "home-gradient":
          "linear-gradient(81.46deg, #134CB3 20.92%, #1B1871 60.11%, #081226 93.98%)",
        /* Garnet brand gradients */
        "hero-gradient": "radial-gradient(73.47% 94.63% at 92.27% 0%, #ED1B24 0%, #040404 100%)",
        "banner-gradient": "radial-gradient(55.96% 278.8% at 37.85% 50%, #ED1B24 0%, #040404 100%)",
        "card-dark-gradient": "radial-gradient(84.74% 92.34% at 37.85% 50%, #ED1B24 0%, #040404 100%)",
        "footer-gradient": "radial-gradient(82.75% 47.93% at 30.97% -23.74%, #ED1B24 0%, #040404 100%)",
      },
      colors: {
        /* Legacy colors — kept for other pages */
        background: "#000715",
        secondarybg: "#010A1A",
        paragraph: "#FFFFFF",
        thirdbg: "#000F23",
        footerbg: "#000818",
        "btn-primary": "#134CB3",
        carouselCard: "#05132E",
        progressBar: "#2F95FF",
        "card-hover": "#0B2B65",
        fourthbg: "#131822",
        "background-card": "#0e1623",
        "background-dot": "#4c5058",
        "selected-dot": "#4983ea",
        "recognition-dot": "#D9D9D9",
        "get-in-touch-color": "#134cb3",
        "form-background": "#000f29",
        "submit-button": "#134cb3",
        "button-text": "#2e60ba",
        "service-card": "#d9d9d9",
        "form-border-color": "#1482fd",
        "getdetails-form-background": "#020d23",
        "accordion-border": "#003593",
        "experties-background": "#0d1421",
        "list-dots": "#f28724",
        "intelligence-bg":"#131821",
        "new-background":"#1482FD",
        /* Garnet brand tokens */
        primary: "#ED1B24",
        "primary-dark": "#B81D23",
        garnet: "#040404",
        surface: "#FAFAFA",
        muted: "#6F6F6F",
        secondary: "#3B3A3A",
        border: "#DADADA",
      },
      keyframes: {
        "pulse-ring": {
          "0%":   { transform: "scale(0.9)", opacity: "0.8" },
          "70%":  { transform: "scale(1.4)", opacity: "0" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
      transitionProperty: {
        all: "all",
      },
      transitionDuration: {
        DEFAULT: "250ms",
      },
      fontFamily: {
        // Helvetica Neue is now the global primary font.
        // `var(--font-helvetica-neue)` is injected by next/font/local in layout.tsx.
        sans: ["var(--font-helvetica-neue)", "Helvetica", "Arial", "sans-serif"],
        helvetica: ["var(--font-helvetica-neue)", "Helvetica", "Arial", "sans-serif"],
        // Keep these for any legacy components that still reference them
        display: ["var(--font-helvetica-neue)", "Helvetica", "Arial", "sans-serif"],
        outfit: ["var(--font-helvetica-neue)", "sans-serif"],
        satoshi: ["var(--font-helvetica-neue)", "sans-serif"],
      },
      maxWidth: {
        "screen-xs": "640px",
        "screen-sm": "768px",
        // 100% of the viewport width for small screens
        "screen-md": "1024px",
        // 768px for medium screens
        "screen-lg": "1280px",
        // 960px for large screens
        "screen-xl": "1350px",
        // 1280px for extra large screens
        "screen-2xl": "1536px",
        // 1350px for 2XL screens
      },
    },
  },
  plugins: [],
};
export default config;
