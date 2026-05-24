import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-secondary-container": "#007432",
        "on-tertiary-fixed-variant": "#6d3a00",
        "secondary-fixed": "#6bff8f",
        "on-background": "#0b1c30",
        "tertiary-fixed": "#ffdcc2",
        "inverse-on-surface": "#eaf1ff",
        "surface": "#f8f9ff",
        "error": "#ba1a1a",
        "surface-container-low": "#eff4ff",
        "surface-tint": "#0c56d0",
        "background": "#f8f9ff",
        "on-primary-fixed-variant": "#0040a2",
        "inverse-surface": "#213145",
        "outline-variant": "#c3c6d6",
        "error-container": "#ffdad6",
        "on-surface-variant": "#434654",
        "secondary": "#006e2f",
        "secondary-container": "#6bff8f",
        "secondary-fixed-dim": "#4ae176",
        "surface-container": "#e5eeff",
        "tertiary": "#683700",
        "surface-container-lowest": "#ffffff",
        "on-primary-container": "#c4d2ff",
        "surface-variant": "#d3e4fe",
        "surface-container-high": "#dce9ff",
        "primary-fixed-dim": "#b2c5ff",
        "on-primary": "#ffffff",
        "inverse-primary": "#b2c5ff",
        "on-tertiary": "#ffffff",
        "surface-bright": "#f8f9ff",
        "primary-fixed": "#dae2ff",
        "on-tertiary-fixed": "#2e1500",
        "outline": "#737685",
        "on-error": "#ffffff",
        "on-secondary-fixed": "#002109",
        "surface-container-highest": "#d3e4fe",
        "on-tertiary-container": "#ffc99d",
        "primary-container": "#0052cc",
        "on-error-container": "#93000a",
        "on-primary-fixed": "#001848",
        "on-secondary-fixed-variant": "#005321",
        "primary": "#003d9b",
        "on-secondary": "#ffffff",
        "surface-dim": "#cbdbf5",
        "tertiary-container": "#8a4b00",
        "on-surface": "#0b1c30",
        "tertiary-fixed-dim": "#ffb77a"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "stack-lg": "3rem",
        "margin-mobile": "1rem",
        "stack-sm": "0.5rem",
        "stack-md": "1.5rem",
        "gutter": "1.5rem",
        "margin-desktop": "5rem"
      },
      fontFamily: {
        "headline-lg": ["Plus Jakarta Sans"],
        "body-md": ["Plus Jakarta Sans"],
        "headline-md": ["Plus Jakarta Sans"],
        "headline-lg-mobile": ["Plus Jakarta Sans"],
        "display-lg": ["Plus Jakarta Sans"],
        "body-lg": ["Plus Jakarta Sans"],
        "label-md": ["Inter"],
        "button-text": ["Plus Jakarta Sans"]
      },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "body-md": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "700" }],
        "display-lg": ["48px", { lineHeight: "60px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["20px", { lineHeight: "30px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "500" }],
        "button-text": ["18px", { lineHeight: "24px", fontWeight: "600" }]
      }
    },
  },
  plugins: [],
};
export default config;
