import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        graphite: '#0C0F12',
        carbon: '#151B21',
        steel: '#94A3B8',
        ember: '#FF4D24',
        glacier: '#E6EEF5'
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 60px rgba(255, 77, 36, 0.2)'
      }
    }
  },
  plugins: []
};

export default config;
