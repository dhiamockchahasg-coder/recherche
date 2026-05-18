/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,scss}',
    './src/**/*.component.html',
    './src/**/*.component.ts'
  ],
  theme: {
    extend: {
      colors: {
        "tertiary-fixed-dim": "#b7c8e1",
        "outline-variant": "#cac4cf",
        "outline": "#79757f",
        "surface-dim": "#d8dadc",
        "inverse-surface": "#2d3133",
        "on-tertiary-container": "#75859d",
        "error-container": "#ffdad6",
        "compliant-green": "#10B981",
        "on-surface-variant": "#48454e",
        "primary-fixed-dim": "#ccbff2",
        "on-secondary": "#ffffff",
        "surface-tint": "#625884",
        "on-tertiary-fixed-variant": "#38485d",
        "error": "#ba1a1a",
        "on-surface": "#191c1e",
        "background": "#f7f9fb",
        "primary-fixed": "#e7deff",
        "surface-container-lowest": "#ffffff",
        "primary": "#000000",
        "secondary-fixed-dim": "#b4c5ff",
        "secondary-fixed": "#dbe1ff",
        "surface-container-high": "#e6e8ea",
        "surface": "#f7f9fb",
        "primary-container": "#1e153d",
        "tertiary-container": "#0b1c30",
        "surface-container-low": "#f2f4f6",
        "brand-accent": "#E91E63",
        "on-tertiary": "#ffffff",
        "risk-red": "#EF4444",
        "inverse-primary": "#ccbff2",
        "on-error": "#ffffff",
        "on-secondary-fixed": "#00174b",
        "warning-orange": "#F59E0B",
        "surface-variant": "#e0e3e5",
        "inverse-on-surface": "#eff1f3",
        "on-primary-fixed": "#1e153d",
        "surface-bright": "#f7f9fb",
        "tertiary-fixed": "#d3e4fe",
        "on-error-container": "#93000a",
        "on-tertiary-fixed": "#0b1c30",
        "on-secondary-container": "#fefcff",
        "on-primary-container": "#887dac",
        "surface-container-highest": "#e0e3e5",
        "tertiary": "#000000",
        "secondary-container": "#316bf3",
        "on-primary": "#ffffff",
        "secondary": "#0051d5",
        "on-background": "#191c1e",
        "on-primary-fixed-variant": "#4a416b",
        "surface-container": "#eceef0",
        "surface-border": "#E2E8F0",
        "on-secondary-fixed-variant": "#003ea8"
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem"
      },
      spacing: {
        xs: "8px",
        xl: "48px",
        gutter: "24px",
        lg: "32px",
        "container-max": "1440px",
        md: "24px",
        base: "4px",
        sm: "16px"
      }
    }
  },
  plugins: []
};
