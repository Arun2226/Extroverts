/** @type {import('tailwindcss').Config} */

/* The splash / brand-rail backdrop, rebuilt as stacked radial gradients so the
   design ships without a single image asset. Exposed as `bg-blobs`. */
const BLOBS = [
  'radial-gradient(38% 30% at 16% 20%, #FF3A12 0%, rgba(255,58,18,0) 66%)',
  'radial-gradient(30% 24% at 30% 34%, #FFC01E 0%, rgba(255,192,30,0) 66%)',
  'radial-gradient(34% 26% at 44% 24%, #FF2E6E 0%, rgba(255,46,110,0) 66%)',
  'radial-gradient(40% 32% at 76% 12%, #1B5CFF 0%, rgba(27,92,255,0) 68%)',
  'radial-gradient(36% 30% at 95% 34%, #00D8E6 0%, rgba(0,216,230,0) 68%)',
  'radial-gradient(30% 26% at 74% 44%, #17DE7C 0%, rgba(23,222,124,0) 68%)',
  'radial-gradient(46% 40% at 50% 6%, #6A00C8 0%, rgba(106,0,200,0) 70%)',
  'linear-gradient(#06060A, #06060A)',
].join(',');

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        surface: {
          DEFAULT: '#141416',
          raised: '#1C1C1F',
          toast: '#232326',
          card: '#0A0A0A',
        },
        brand: '#A855F7',
        danger: '#FF4D5B',
        ok: '#25D07A',
        gold: { DEFAULT: '#C8A02E', light: '#D4AE38', dark: '#B98F1E' },
        permission: '#8AB4F8',
      },

      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },

      /* App-specific breakpoint: where bottom sheets become centred modals. */
      screens: { sheet: '700px' },

      borderRadius: { ctl: '14px', sheet: '22px' },

      height: { ctl: '60px', otp: '66px' },
      minHeight: { ctl: '60px' },

      /* Safe-area aware page padding for notched phones. */
      padding: {
        'safe-top': 'calc(22px + env(safe-area-inset-top))',
        'safe-bottom': 'calc(28px + env(safe-area-inset-bottom))',
        'safe-sheet': 'calc(26px + env(safe-area-inset-bottom))',
        'safe-nav': 'calc(10px + env(safe-area-inset-bottom))',
      },

      backgroundImage: {
        blobs: BLOBS,
        hill: 'radial-gradient(58% 108% at 46% 100%, #0A0A12 0%, #0A0A12 40%, rgba(10,10,18,.72) 60%, rgba(10,10,18,0) 78%)',
        'fade-to-ink': 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 78%)',
        'gold-pill': 'linear-gradient(160deg,#D4AE38,#B98F1E)',
        'gold-dot': 'linear-gradient(160deg,#F5B301,#D08A00)',
      },

      transitionTimingFunction: {
        soft: 'cubic-bezier(.22,.61,.36,1)',
      },

      keyframes: {
        paneIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'none' },
        },
        markIn: {
          from: { opacity: '0', transform: 'translateY(14px) scale(.94)' },
          to: { opacity: '1', transform: 'none' },
        },
        drift: {
          '0%': { transform: 'scale(1) translate3d(0,0,0)' },
          '50%': { transform: 'scale(1.06) translate3d(-1.5%,1%,0)' },
          '100%': { transform: 'scale(1.02) translate3d(1.5%,-1%,0)' },
        },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '18%': { transform: 'translateX(-9px)' },
          '36%': { transform: 'translateX(8px)' },
          '54%': { transform: 'translateX(-5px)' },
          '72%': { transform: 'translateX(4px)' },
          '86%': { transform: 'translateX(-2px)' },
        },
        errIn: {
          from: { opacity: '0', transform: 'translateY(-4px)' },
          to: { opacity: '1', transform: 'none' },
        },
        toastIn: {
          from: { opacity: '0', transform: 'translateY(-16px) scale(.97)' },
          to: { opacity: '1', transform: 'none' },
        },
        toastOut: {
          to: { opacity: '0', transform: 'translateY(-12px) scale(.97)' },
        },
        pingOut: {
          '0%': { transform: 'scale(.5)', opacity: '.9' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        pop: {
          '0%': { transform: 'scale(.6)', opacity: '0' },
          '60%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fall: {
          '0%': { transform: 'translateY(-12vh) rotate(0)', opacity: '1' },
          '100%': { transform: 'translateY(108vh) rotate(720deg)', opacity: '0' },
        },
      },

      animation: {
        paneIn: 'paneIn .38s cubic-bezier(.22,.61,.36,1)',
        markIn: 'markIn .9s cubic-bezier(.22,.61,.36,1) both',
        drift: 'drift 26s ease-in-out infinite alternate',
        shake: 'shake .42s cubic-bezier(.22,.61,.36,1)',
        errIn: 'errIn .22s cubic-bezier(.22,.61,.36,1)',
        toastIn: 'toastIn .3s cubic-bezier(.22,.61,.36,1)',
        toastOut: 'toastOut .26s cubic-bezier(.22,.61,.36,1) forwards',
        pingOut: 'pingOut 2.4s cubic-bezier(.22,.61,.36,1) infinite',
        pop: 'pop .5s cubic-bezier(.22,.61,.36,1) both',
      },

      boxShadow: {
        sheet: '0 -20px 60px rgba(0,0,0,.6)',
        toast: '0 14px 40px rgba(0,0,0,.55)',
      },
    },
  },
  plugins: [],
};
