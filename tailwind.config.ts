import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        carbon: '#0a0b0f',
        graphite: '#141821',
        steel: '#9aa4b2',
        porcelain: '#f6f7fb',
        ember: '#ff3b30'
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 59, 48, 0.35)',
        soft: '0 20px 60px rgba(10, 11, 15, 0.15)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.08), transparent 55%), radial-gradient(circle at 80% 0%, rgba(255, 59, 48, 0.18), transparent 45%), linear-gradient(120deg, rgba(10, 11, 15, 0.98), rgba(20, 24, 33, 0.98))',
        'light-gradient': 'radial-gradient(circle at 20% 20%, rgba(255, 59, 48, 0.12), transparent 50%), radial-gradient(circle at 80% 10%, rgba(12, 24, 43, 0.08), transparent 45%), linear-gradient(120deg, rgba(246, 247, 251, 0.98), rgba(255, 255, 255, 0.98))'
      }
    }
  },
  plugins: []
};

export default config;
