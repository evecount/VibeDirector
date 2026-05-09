
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Hanken Grotesk', 'sans-serif'],
        headline: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        'body-md': ['Hanken Grotesk'],
        'headline-lg': ['Sora'],
        'label-caps': ['JetBrains Mono'],
      },
      colors: {
        background: '#131315',
        foreground: '#e5e1e4',
        surface: '#131315',
        'surface-container': '#201f21',
        'surface-container-lowest': '#0e0e10',
        'surface-container-high': '#2a2a2c',
        'surface-container-highest': '#353437',
        'surface-bright': '#39393b',
        'neon-cyan': '#00f0ff',
        'neon-magenta': '#ff00ff',
        primary: {
          DEFAULT: '#dbfcff',
          foreground: '#00363a',
          container: '#00f0ff',
          'fixed-dim': '#00dbe9',
        },
        secondary: {
          DEFAULT: '#ffb1c3',
          foreground: '#66002c',
          container: '#ff4b89',
          'fixed-dim': '#ffb1c3',
        },
        tertiary: {
          DEFAULT: '#e1ffd1',
          'fixed-dim': '#2ae500',
        },
        muted: {
          DEFAULT: '#353437',
          foreground: '#b9cacb',
        },
        accent: {
          DEFAULT: '#00dbe9',
          foreground: '#002022',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#93000a',
        },
        'on-surface-variant': '#b9cacb',
        'outline-variant': '#3b494b',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: '0.75rem',
      },
      spacing: {
        'margin-mobile': '20px',
        unit: '8px',
        gutter: '24px',
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        wave: 'wave 1s ease-in-out infinite',
        'neon-pulse': 'neon-pulse-anim 2s infinite ease-in-out',
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(0.5)' },
          '50%': { transform: 'scaleY(1.5)' },
        },
        'neon-pulse-anim': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 219, 233, 0.5), inset 0 0 10px rgba(0, 219, 233, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 219, 233, 0.8), inset 0 0 20px rgba(0, 219, 233, 0.5)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 15px #00f0ff, 0 0 30px #00f0ff' },
          '50%': { boxShadow: '0 0 25px #00f0ff, 0 0 50px #00f0ff' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
