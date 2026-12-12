import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Brand tokens */
        primary: {
          DEFAULT: "#0F2942",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#C9A227",
          hover: "#A88419",
          foreground: "#0F2942",
        },
        turquoise: {
          DEFAULT: "#0E7490",
          foreground: "#FFFFFF",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#1EBE57",
          foreground: "#FFFFFF",
        },

        /* Surface tokens */
        background: "#FFFFFF",
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F4F7FA",
        },
        foreground: "#000000",
        muted: {
          DEFAULT: "#F4F7FA",
          foreground: "#1F2937",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#000000",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#000000",
        },
        border: "#DDE5ED",
        input: "#DDE5ED",
        ring: "#0F2942",
        destructive: {
          DEFAULT: "#DC2626",
          foreground: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
};

export default config;
