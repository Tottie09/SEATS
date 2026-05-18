import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.15)',
      },
      colors: {
        floor: {
          surface: '#111827',
          card: '#1f2937',
          border: '#374151',
          accent: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
};

export default config;
