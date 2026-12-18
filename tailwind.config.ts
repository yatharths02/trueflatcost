import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        'fintech': '0 10px 35px -12px rgba(15, 23, 42, 0.09)',
        'fintech-dark': '0 14px 40px -12px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
