import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        primary: 'hsl(var(--primary))',
        'primary-foreground': 'hsl(var(--primary-foreground))',
        secondary: 'hsl(var(--secondary))',
        'secondary-foreground': 'hsl(var(--secondary-foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        'neon-cyan': '#00e5cc',
        'neon-purple': '#b44dff',
        'neon-orange': '#ff9634',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 229, 204, 0.15), 0 0 60px rgba(0, 229, 204, 0.05)',
        'neon-purple': '0 0 20px rgba(180, 77, 255, 0.15), 0 0 60px rgba(180, 77, 255, 0.05)',
        'neon-orange': '0 0 20px rgba(255, 150, 52, 0.15), 0 0 60px rgba(255, 150, 52, 0.05)',
        panel: '0 4px 30px rgba(0, 0, 0, 0.3)',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['"Exo 2"', 'sans-serif'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(0, 229, 204, 0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(0, 229, 204, 0.5), 0 0 60px rgba(0, 229, 204, 0.15)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite',
        orbit: 'orbit 20s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
