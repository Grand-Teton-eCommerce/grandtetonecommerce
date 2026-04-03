import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:   '#0F1F38',
        pine:   '#1E3A2F',
        stone:  '#8C8C85',
        amber:  '#C17F3A',
        cream:  '#F5F3EE',
        ink:    '#1A1A1A',
        border: '#E8E6DF',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem,6vw,5rem)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem,4vw,3.5rem)', { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.75rem,3vw,2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'label':      ['0.75rem', { lineHeight: '1', letterSpacing: '0.12em' }],
      },
      borderRadius: {
        card: '8px',
        btn:  '4px',
      },
      boxShadow: {
        card:       '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.06)',
        nav:        '0 1px 0 rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(to bottom, rgba(15,31,56,0.55) 0%, rgba(15,31,56,0.40) 40%, rgba(15,31,56,0.70) 100%)',
      },
    },
  },
  plugins: [],
}

export default config
