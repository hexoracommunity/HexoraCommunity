import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        hexbg: {
          DEFAULT: '#0A0D18',
          panel: '#121729',
          raised: '#1A2036',
        },
        hexgold: {
          DEFAULT: '#F2B705',
          soft: '#F5C93F',
        },
        hexviolet: {
          DEFAULT: '#7C5CFC',
          soft: '#9B82FF',
        },
        hexline: '#242B45',
        hextext: {
          DEFAULT: '#E7E9F3',
          muted: '#8991B3',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      backgroundImage: {
        'hex-grid': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 0 L56 16 L56 50 L28 66 L0 50 L0 16 Z' fill='none' stroke='%23242B45' stroke-width='1' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(242,183,5,0.15), 0 0 40px -10px rgba(242,183,5,0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
