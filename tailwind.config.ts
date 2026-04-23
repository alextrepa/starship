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
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.75rem',
        '3xl': '2rem',
      },
      boxShadow: {
        panel: '0 20px 60px rgba(26, 21, 68, 0.18)',
        bubble: '0 14px 40px rgba(49, 176, 199, 0.18)',
      },
      fontFamily: {
        display: ['"Avenir Next"', '"Trebuchet MS"', 'sans-serif'],
        body: ['"Avenir Next"', '"Trebuchet MS"', 'sans-serif'],
      },
      backgroundImage: {
        stars:
          'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.9) 0 2px, transparent 2px), radial-gradient(circle at 72% 24%, rgba(255,255,255,0.6) 0 1.5px, transparent 1.5px), radial-gradient(circle at 48% 80%, rgba(255,255,255,0.7) 0 2px, transparent 2px)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(255, 151, 82, 0.0)' },
          '50%': { boxShadow: '0 0 28px rgba(255, 151, 82, 0.26)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        glow: 'glow 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
