import tailwindAnimate from "tailwindcss-animate"

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        /* Bankify Warm Parchment & Amber/Gold Palette (Non-Green) */
        parchment: {
          DEFAULT: '#F4F1EC',
          light: '#FAFAF8',
          dark: '#EDE9E3',
        },
        gold: {
          DEFAULT: '#D4972A',
          hover: '#B8811F',
          soft: '#F2C96E',
          muted: 'rgba(212, 151, 42, 0.08)',
        },
        amber: {
          DEFAULT: '#C58B2B',
          dark: '#9A6A1A',
          light: '#F5D78B',
        },
        charcoal: {
          DEFAULT: '#181614',
          light: '#24211E',
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        primary: {
          DEFAULT: "#D4972A",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#F4F1EC",
          foreground: "#1A1A18",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "3xl": "1.5rem",
        "4xl": "2rem",
        "pill": "999px",
      },
      boxShadow: {
        'warm': '0 2px 24px rgba(0,0,0,0.04)',
        'warm-lg': '0 32px 64px -12px rgba(0,0,0,0.08), 0 8px 24px -4px rgba(0,0,0,0.04)',
        'warm-xl': '0 40px 80px -20px rgba(0,0,0,0.12)',
        'gold': '0 1px 3px rgba(212, 151, 42, 0.25), 0 4px 12px rgba(212, 151, 42, 0.15)',
        'gold-hover': '0 4px 20px rgba(212, 151, 42, 0.35)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(28px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "float": "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindAnimate],
}
