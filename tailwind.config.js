/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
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
        // KIAR Design Tokens
        'kiar-black': '#0A0A0A',
        'kiar-charcoal': '#1A1A1A',
        'kiar-gray-soft': '#F5F5F5',
        'kiar-gray-mid': '#9A9A9A',
        'kiar-gray-light': '#E5E5E5',
        'kiar-smoke': '#8A8A8A',
        'kiar-silver': '#C0C0C0',
        'kiar-cherry': '#C8555A',
        'kiar-cherry-muted': 'rgba(200, 85, 90, 0.12)',
        'kiar-cacao': '#6B4C3B',
        'kiar-cacao-muted': 'rgba(107, 76, 59, 0.08)',
        'kiar-whatsapp': '#25D366',
      },
      fontFamily: {
        'display': ['"Clash Display"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(48px, 10vw, 180px)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'h1': ['clamp(36px, 5vw, 64px)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'h2': ['clamp(24px, 3vw, 40px)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'h3': ['clamp(18px, 2vw, 24px)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body-lg': ['18px', { lineHeight: '1.7', letterSpacing: '0.01em' }],
        'body': ['16px', { lineHeight: '1.6', letterSpacing: '0.01em' }],
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        'nav': ['14px', { lineHeight: '1', letterSpacing: '0.01em' }],
      },
      spacing: {
        'section': '120px',
        'section-mobile': '64px',
        'container-pad': '24px',
        'container-pad-mobile': '16px',
      },
      maxWidth: {
        'container': '1280px',
        'legal': '800px',
      },
      borderRadius: {
        'card': '20px',
        'pill': '100px',
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'card': '0 12px 40px rgba(0,0,0,0.06)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.08)',
        'button': '0 4px 16px rgba(0,0,0,0.12)',
        'wa': '0 4px 16px rgba(0,0,0,0.15)',
        'wa-hover': '0 6px 24px rgba(0,0,0,0.2)',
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
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "wa-pulse": {
          "0%, 100%": { boxShadow: "0 4px 16px rgba(0,0,0,0.15)" },
          "50%": { boxShadow: "0 4px 24px rgba(0,0,0,0.25)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        "cookie-in": {
          from: { transform: "translateY(100%)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "wa-pulse": "wa-pulse 4s ease-in-out infinite",
        "bounce-subtle": "bounce-subtle 2s ease-in-out infinite",
        "cookie-in": "cookie-in 0.4s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
