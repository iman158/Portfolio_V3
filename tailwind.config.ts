import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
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
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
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
        // ARPAnet/Telnet color scheme
        "amber-primary": "#ffbf00",
        "amber-secondary": "#ff8c00",
        "amber-dark": "#cc9900",
        "amber-light": "#ffcc33",
        "amber-bright": "#ffff00",
        "terminal-bg": "#1a1a00",
        "terminal-dark": "#0d0d00",
        "terminal-border": "#ff8c00",
        "phosphor-green": "#33ff33", // For occasional green accents
        "warning-red": "#ff3333", // For errors/warnings
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        mono: ["Monaco", "Menlo", "Ubuntu Mono", "Consolas", "source-code-pro", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        scanlines: "scanlines 2s linear infinite",
      },
      keyframes: {
        glow: {
          "0%": {
            boxShadow: "0 0 5px #ffbf00, 0 0 10px #ffbf00, 0 0 15px #ffbf00",
          },
          "100%": {
            boxShadow: "0 0 10px #ffbf00, 0 0 20px #ffbf00, 0 0 30px #ffbf00",
          },
        },
        scanlines: {
          "0%": {
            transform: "translateY(-100%)",
          },
          "100%": {
            transform: "translateY(100vh)",
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
