/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#991B1B',
        'primary-dark': '#7F1D1D',
        'primary-light': '#DC2626',
        emas: '#D99B26',
        'accent-yellow': '#FBBF24',
        'accent-warm': '#FEF3C7',
        canvas: '#FFFBEB',
        card: '#FFFFFF',
        'text-main': '#1C1917',
        'text-muted': '#78716C',
        success: '#15803D',
        whatsapp: '#25D366'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        badge: ['"DM Sans"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.05em',
        widest2: '0.1em',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}