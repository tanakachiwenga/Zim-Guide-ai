import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#109618', // Zimbabwe flag green
        secondary: '#FFCD00', // Zimbabwe flag gold/yellow
        success: '#16a34a',
        warning: '#CE1126', // Zimbabwe flag red
        error: '#CE1126',
        // Zimbabwe flag colors
        zimbabwe: {
          green: '#109618',
          gold: '#FFCD00',
          red: '#CE1126',
          black: '#000000',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-in-out',
        'slide-in-up': 'slideInUp 300ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideInUp: {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
