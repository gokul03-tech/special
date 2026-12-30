/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crimson: '#350B18',
        burgundy: '#641C32',
        roseRed: '#9E354B',
        gold: '#D6AD72',
        ivory: '#F5EBDD',
        softwhite: '#FFFFFF',
        wine: '#210711',
        navy: '#350B18',
        deepblue: '#641C32',
        warmcream: '#F5EBDD',
        midnight: '#210711',
        plum: '#350B18',
        rosegold: '#D6AD72',
        rose: '#D6AD72',
        cream: '#F5EBDD',
        blush: '#9E354B',
        lavender: '#641C32',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(53, 11, 24, 0.14)',
        glow: '0 0 40px rgba(214, 173, 114, 0.42)',
        rosegold: '0 12px 36px rgba(214, 173, 114, 0.32)',
        envelope: '0 24px 60px rgba(33, 7, 17, 0.36)',
        cinematic: '0 30px 80px rgba(33, 7, 17, 0.55)',
      },
      backgroundImage: {
        'romantic-mesh':
          'radial-gradient(at 15% 15%, rgba(158, 53, 75, 0.20) 0px, transparent 55%), radial-gradient(at 85% 20%, rgba(214, 173, 114, 0.18) 0px, transparent 50%), radial-gradient(at 50% 85%, rgba(100, 28, 50, 0.14) 0px, transparent 55%)',
        'midnight-mesh':
          'radial-gradient(at 20% 20%, rgba(100, 28, 50, 0.72) 0px, transparent 50%), radial-gradient(at 80% 30%, rgba(214, 173, 114, 0.20) 0px, transparent 45%), radial-gradient(at 50% 90%, rgba(33, 7, 17, 0.94) 0px, transparent 55%)',
        'cinematic-mesh':
          'radial-gradient(at 18% 12%, rgba(100, 28, 50, 0.92) 0px, transparent 55%), radial-gradient(at 82% 18%, rgba(214, 173, 114, 0.24) 0px, transparent 48%), radial-gradient(at 50% 88%, rgba(33, 7, 17, 0.96) 0px, transparent 60%)',
      },
    },
  },
  plugins: [],
};
