import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Black/red design system
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          850: '#0d0d0d',
          800: '#111111',
          700: '#151515',
          600: '#1c1c1c',
          500: '#232323',
          400: '#2b2b2b',
        },
        brand: {
          // Reds
          50: '#fff1f1',
          100: '#ffdede',
          200: '#ffbfbf',
          300: '#ff9191',
          400: '#ff5d5d',
          500: '#ff3b3b', // primary accent
          600: '#e11d48', // deep accent
          700: '#b91c3c',
          800: '#991b2e',
          900: '#7f1d28',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '12px',
        lg: '14px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,59,59,0.25), 0 8px 30px rgba(255,59,59,0.15)',
        soft: '0 4px 24px rgba(0,0,0,0.45)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(0,0,0,0.45)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'ease-out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
