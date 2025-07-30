/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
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
          DEFAULT: "hsl(120, 60%, 85%)", // Pale light green
          foreground: "hsl(120, 80%, 20%)",
        },
        secondary: {
          DEFAULT: "hsl(50, 70%, 90%)", // Muted light yellow
          foreground: "hsl(50, 80%, 25%)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(50, 40%, 95%)", // Very light yellow
          foreground: "hsl(50, 30%, 40%)",
        },
        accent: {
          DEFAULT: "hsl(120, 40%, 92%)", // Very pale green
          foreground: "hsl(120, 50%, 30%)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom healthcare theme colors
        healthcare: {
          green: {
            50: "hsl(120, 60%, 97%)",
            100: "hsl(120, 60%, 92%)",
            200: "hsl(120, 60%, 85%)",
            300: "hsl(120, 60%, 75%)",
            400: "hsl(120, 60%, 65%)",
            500: "hsl(120, 60%, 55%)",
          },
          yellow: {
            50: "hsl(50, 70%, 97%)",
            100: "hsl(50, 70%, 92%)",
            200: "hsl(50, 70%, 85%)",
            300: "hsl(50, 70%, 75%)",
            400: "hsl(50, 70%, 65%)",
            500: "hsl(50, 70%, 55%)",
          }
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
  plugins: [require("tailwindcss-animate")],
} 