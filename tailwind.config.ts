import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './content/**/*.mdx',
  ],
  theme: {
    extend: {
      colors: {
        // OKLCH Color System - Perceptually Uniform
        void: 'oklch(0.03 0 0)',
        ember: 'oklch(0.15 0.02 30)',
        dawn: 'oklch(0.35 0.08 45)',
        morning: 'oklch(0.55 0.12 60)',
        zenith: 'oklch(0.85 0.15 85)',
        horizon: 'oklch(0.95 0.02 95)',
        thread: 'oklch(0.72 0.18 75)',
        memory: 'oklch(0.48 0.14 280)',
        growth: 'oklch(0.58 0.16 145)',
        warning: 'oklch(0.52 0.22 25)',
        // Semantic mappings
        bg: 'var(--color-bg)',
        fg: 'var(--color-fg)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        card: 'var(--color-card)',
        border: 'var(--color-border)',
      },
      fontFamily: {
        sans: ['var(--font-inter-tight)', 'system-ui', 'sans-serif'],
        devanagari: [
          'var(--font-noto-devanagari)',
          'var(--font-inter-tight)',
          'system-ui',
          'sans-serif',
        ],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: [
          'clamp(3rem, 8vw, 12rem)',
          { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '200' },
        ],
        headline: [
          'clamp(2rem, 5vw, 6rem)',
          { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '300' },
        ],
        title: ['clamp(1.5rem, 3vw, 3rem)', { lineHeight: '1.2', fontWeight: '400' }],
        body: ['clamp(1rem, 1.2vw, 1.25rem)', { lineHeight: '1.7', fontWeight: '400' }],
        caption: ['clamp(0.75rem, 1vw, 0.875rem)', { lineHeight: '1.5', fontWeight: '400' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },
      animation: {
        breath: 'breath 8s ease-in-out infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'thread-pull': 'threadPull 1.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards',
        bloom: 'bloom 1.6s cubic-bezier(0, 0.8, 0.2, 1) forwards',
        settle: 'settle 1.2s cubic-bezier(0.1, 0.7, 0.3, 1) forwards',
      },
      keyframes: {
        breath: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.02)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(0.5rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(1rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        threadPull: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        bloom: {
          '0%': { filter: 'brightness(0.5) blur(4px)', transform: 'scale(0.95)' },
          '100%': { filter: 'brightness(1) blur(0)', transform: 'scale(1)' },
        },
        settle: {
          '0%': { transform: 'translateY(-2rem) rotate(5deg)', opacity: '0' },
          '60%': { transform: 'translateY(0.25rem) rotate(-1deg)', opacity: '0.8' },
          '100%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
        },
      },
      transitionDuration: {
        micro: '150ms',
        meso: '400ms',
        macro: '800ms',
        ritual: '1600ms',
      },
      transitionTimingFunction: {
        thread: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        breath: 'cubic-bezier(0.4, 0, 0.6, 1)',
        bloom: 'cubic-bezier(0, 0.8, 0.2, 1)',
        settle: 'cubic-bezier(0.1, 0.7, 0.3, 1)',
        seed: 'cubic-bezier(0.3, 0, 0.5, 0.8)',
        page: 'cubic-bezier(0.32, 0, 0.67, 0)',
      },
      boxShadow: {
        thread: '0 0 40px -8px oklch(0.72 0.18 75 / 0.4)',
        card: '0 4px 24px -4px oklch(0 0 0 / 0.3), 0 0 0 1px oklch(1 0 0 / 0.05)',
        elevated: '0 12px 48px -12px oklch(0 0 0 / 0.4), 0 0 0 1px oklch(1 0 0 / 0.08)',
      },
      backdropBlur: {
        thread: '20px',
      },
    },
  },
  plugins: [],
};

export default config;
