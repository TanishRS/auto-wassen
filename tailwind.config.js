/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm cream paper backgrounds
        paper: {
          50: '#FFFFFF',
          100: '#FBFAF5',
          200: '#F4F1E9',
          300: '#EAE5D5',
          400: '#D6CFB9',
        },
        // Deep ink for text — used on light backgrounds
        ink: {
          950: '#0B0F17',
          900: '#181E2A',
          800: '#283041',
          700: '#3B4458',
          600: '#566076',
          500: '#7A8395',
          400: '#A2A9B8',
          300: '#C7CCD6',
        },
        brand: {
          50: '#E9F1FF',
          100: '#CFDFFF',
          200: '#9CBEFF',
          300: '#5E98FF',
          400: '#2F76FF',
          500: '#1E5EFF',
          600: '#0E45D9',
          700: '#0937AD',
          800: '#082A85',
          900: '#061E5F',
        },
        flame: {
          200: '#FFE3B5',
          300: '#FFC872',
          400: '#FFA040',
          500: '#FF7A1F',
          600: '#F35313',
          700: '#C43A05',
        },
        hazard: '#FFC940',
        signal: '#FF3D3D',
      },
      fontFamily: {
        // Industrial condensed display — garage shop sign vibe
        display: ['"Anton"', '"Bebas Neue"', 'sans-serif'],
        // Editorial italic for the human accent words
        serif: ['"Instrument Serif"', '"Times New Roman"', 'serif'],
        // Clean body text
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Hand-drawn personality
        hand: ['"Caveat"', 'cursive'],
        // Spec / tags
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'paper-grain':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0.10 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        'hazard-tape':
          'repeating-linear-gradient(45deg, #FFC940 0 14px, #0B0F17 14px 28px)',
        'soft-glow':
          'radial-gradient(ellipse at center, rgba(30,94,255,0.18) 0%, rgba(255,255,255,0) 65%)',
      },
      boxShadow: {
        card: '0 1px 0 rgba(11,15,23,0.04), 0 12px 32px -16px rgba(11,15,23,0.12)',
        'card-hover':
          '0 1px 0 rgba(11,15,23,0.05), 0 24px 60px -20px rgba(30,94,255,0.28)',
        stamp: 'inset 0 0 0 2px #0B0F17',
        'brand-glow': '0 18px 40px -16px rgba(30,94,255,0.55)',
      },
      animation: {
        'shine-sweep': 'shine-sweep 2.6s linear infinite',
        'flicker': 'flicker 1.8s ease-in-out infinite',
        'wiggle': 'wiggle 2.8s ease-in-out infinite',
        'drive': 'drive 22s linear infinite',
        'rotor': 'rotor 1.6s linear infinite',
        'tape-scroll': 'tape-scroll 18s linear infinite',
      },
      keyframes: {
        'shine-sweep': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        flicker: {
          '0%,100%': { transform: 'translateY(0) scaleY(1)', opacity: '1' },
          '25%': { transform: 'translateY(-1px) scaleY(1.06)', opacity: '.92' },
          '50%': { transform: 'translateY(1px) scaleY(0.96)', opacity: '1' },
          '75%': { transform: 'translateY(-1px) scaleY(1.04)', opacity: '.95' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        drive: {
          '0%': { transform: 'translateX(-25%)' },
          '100%': { transform: 'translateX(120vw)' },
        },
        rotor: {
          to: { transform: 'rotate(360deg)' },
        },
        'tape-scroll': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
    },
  },
  plugins: [],
}
