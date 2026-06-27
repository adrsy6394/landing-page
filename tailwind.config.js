/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#E05200", // Darker Orange for WCAG contrast AA
          hover: "#C74900",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#0D9488", // Teal / Mint Green
          hover: "#0F766E",
          foreground: "#FFFFFF",
        },
        neutral: {
          dark: "#1F2937", // Dark Gray (headings)
          medium: "#4B5563", // Medium Gray (paragraphs)
          light: "#F3F4F6", // Light Gray (borders, bg)
        },
        accent: {
          DEFAULT: "#2DD4BF", // Light Mint Green
          foreground: "#1F2937",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1F2937",
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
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
    },
  },
  plugins: [require("tailwindcss-animate")],
}
