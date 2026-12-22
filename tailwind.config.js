/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FAF8FD',
        silk: '#F2ECF9',
        mist: '#E6DCF5',
        lavender: '#CDB8EE',
        iris: '#6C5B85',
        royal: '#2D1154',
        plum: '#1E0B38',
        midnight: '#130724',
        obsidian: '#0B0416',
        champagne: '#C9A46C',
        rosegold: '#D9B892',
        goldlight: '#EDD7B2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -15px rgba(30, 11, 56, 0.14)',
        'luxury-lg': '0 40px 90px -20px rgba(30, 11, 56, 0.22)',
        gold: '0 16px 40px -12px rgba(201, 164, 108, 0.35)',
        glass: '0 12px 36px -8px rgba(45, 17, 84, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.78)',
        phone: '0 50px 110px -20px rgba(19, 7, 36, 0.38), 0 0 0 1px rgba(255,255,255,0.45)',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'marquee-reverse': 'marquee-reverse 42s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
        'spin-slow': 'spin 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
      },
    },
  },
  plugins: [],
};
