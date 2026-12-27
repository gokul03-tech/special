/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#F7DDE8',
        lavender: '#DCD1F1',
        cream: '#FFF9F4',
        rose: '#D995B2',
        rosegold: '#C88D84',
        plum: '#49364B',
        midnight: '#1C1427',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(73, 54, 75, 0.08)',
        glow: '0 0 40px rgba(217, 149, 178, 0.35)',
        rosegold: '0 12px 36px rgba(200, 141, 132, 0.28)',
        envelope: '0 24px 60px rgba(73, 54, 75, 0.16)',
      },
      backgroundImage: {
        'romantic-mesh':
          'radial-gradient(at 15% 15%, rgba(247, 221, 232, 0.85) 0px, transparent 55%), radial-gradient(at 85% 20%, rgba(220, 209, 241, 0.8) 0px, transparent 50%), radial-gradient(at 50% 85%, rgba(200, 141, 132, 0.22) 0px, transparent 55%)',
        'midnight-mesh':
          'radial-gradient(at 20% 20%, rgba(121, 86, 149, 0.35) 0px, transparent 50%), radial-gradient(at 80% 30%, rgba(217, 149, 178, 0.2) 0px, transparent 45%), radial-gradient(at 50% 90%, rgba(73, 54, 75, 0.6) 0px, transparent 55%)',
      },
    },
  },
  plugins: [],
};
