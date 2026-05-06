import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        elite: {
          dark: '#0f1115',
          gold: '#d4af37',
          'gold-dark': '#b8941f',
          'gold-light': '#e8c547',
          gray: '#1a1d23',
          'gray-light': '#2a2e36',
          'gray-lighter': '#3a3e46',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4af37 0%, #b8941f 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0f1115 0%, #1a1d23 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'gold-glow-lg': '0 0 40px rgba(212, 175, 55, 0.4)',
      },
      borderColor: {
        elite: '#d4af37',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
};

export default config;
