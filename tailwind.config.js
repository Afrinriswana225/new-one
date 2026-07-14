/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020817',
          900: '#060F26',
          800: '#091533',
          750: '#0D1D40',
          700: '#152444',
        },
        electric: {
          DEFAULT: '#2563EB',
          light:   '#38BDF8',
          mid:     '#60A5FA',
          white:   '#FFFFFF',
        },
        violet: {
          DEFAULT: '#7C3AED',
          light:   '#A78BFA',
          mid:     '#8B5CF6',
        },
        slate: {
          body: '#94A3C8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        outfit:  ['"Outfit"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'accent-gradient':       'linear-gradient(90deg, #2563EB 0%, #38BDF8 55%, #60A5FA 100%)',
        'accent-gradient-radial':'radial-gradient(circle, #38BDF8 0%, #2563EB 60%, transparent 100%)',
        'violet-gradient':       'linear-gradient(90deg, #7C3AED 0%, #A78BFA 55%, #38BDF8 100%)',
        'hero-gradient':         'linear-gradient(135deg, #020817 0%, #060F26 50%, #020817 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(56, 189, 248, 0.25)',
        'glow-md': '0 0 40px rgba(56, 189, 248, 0.40)',
        'glow-lg': '0 0 80px rgba(37, 99, 235, 0.45)',
        'glow-xl': '0 0 120px rgba(37, 99, 235, 0.50)',
        'violet':  '0 0 40px rgba(124, 58, 237, 0.40)',
      },
      animation: {
        'spin-slow':   'spin 20s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'pulse-glow':  'pulse-glow 3s ease-in-out infinite',
        'bounce-slow': 'bounce-slow 2s ease-in-out infinite',
        'gradient-x':  'gradient-sweep 6s ease infinite',
        'fade-in':     'fade-in 0.6s ease forwards',
        'slide-up':    'slide-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-18px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
          '50%':       { opacity: 1,   transform: 'scale(1.06)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':       { transform: 'translateY(10px)' },
        },
        'gradient-sweep': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':       { backgroundPosition: '100% 50%' },
        },
        'fade-in': {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        'slide-up': {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
