import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette derived from Ella posters
        gold: {
          DEFAULT: '#C2A065',
          light: '#D8BD8A',
          dark: '#A8854B',
        },
        ink: {
          DEFAULT: '#16140F', // deep charcoal/black
          soft: '#22201A',
          muted: '#3A372F',
        },
        cream: {
          DEFAULT: '#F6F3EC',
          soft: '#FBFAF6',
        },
        // Semantic, theme-aware tokens (back currentColor-opacity needs)
        hair: 'var(--border)',
        mute: 'var(--border-strong)',
        faint: 'var(--faint)',
        dim: 'var(--fg-muted)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        logo: ['var(--font-logo)', 'Brush Script MT', 'cursive'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.35em',
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(0,0,0,0.18)',
        card: '0 20px 60px -20px rgba(0,0,0,0.28)',
        gold: '0 12px 40px -10px rgba(194,160,101,0.45)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease forwards',
      },
    },
  },
  plugins: [],
};

export default config;
