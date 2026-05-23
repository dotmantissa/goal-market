import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#003049', dark: '#002438', mid: '#004060' },
        teal: { DEFAULT: '#36BA98', dim: '#2A9478', light: '#4DD4B0' },
        cream: { DEFAULT: '#F1E2D1', dim: '#C8B9A8', muted: '#8A7B6E' },
        danger: '#E63946',
        amber: '#F4A261'
      }
    }
  },
  plugins: []
} satisfies Config;
