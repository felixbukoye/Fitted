/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF3EA',
          100: '#FDE3D3',
          200: '#F9C9AE',
          500: '#F26B1D',
          600: '#CC4308',
          700: '#A8360A',
        },
        ink: {
          900: '#1D1612',
          700: '#4A3F38',
          500: '#7A6C63',
          400: '#A89B92',
        },
        line: '#EFE6DF',
        surface: '#FBF7F3',
        card: '#FFFFFF',
        tile: '#F3F1EF',
        success: {
          DEFAULT: '#1F9D55',
          bg: '#E4F5EB',
        },
        warning: {
          DEFAULT: '#E8A317',
          bg: '#FFF4DB',
        },
        error: {
          DEFAULT: '#D92D20',
          bg: '#FEE9E7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['36px', { lineHeight: '42px', fontWeight: '600' }],
        wordmark: ['28px', { lineHeight: '32px', fontWeight: '600' }],
        title: ['28px', { lineHeight: '34px', fontWeight: '600' }],
        h2: ['22px', { lineHeight: '28px', fontWeight: '600' }],
        h3: ['18px', { lineHeight: '24px', fontWeight: '600' }],
        body: ['16px', { lineHeight: '24px' }],
        small: ['14px', { lineHeight: '20px' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '500' }],
        overline: ['11px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.08em' }],
        price: ['20px', { lineHeight: '24px', fontWeight: '600' }],
        'price-sm': ['16px', { lineHeight: '20px', fontWeight: '600' }],
      },
      borderRadius: {
        12: '12px',
        16: '16px',
        20: '20px',
        24: '24px',
        28: '28px',
        pill: '999px',
      },
      boxShadow: {
        s1: '0 1px 2px rgba(60, 35, 20, 0.06)',
        s2: '0 8px 24px rgba(60, 35, 20, 0.08)',
        s3: '0 -8px 32px rgba(60, 35, 20, 0.10)',
        glow: '0 8px 20px rgba(204, 67, 8, 0.28)',
        frame: '0 24px 48px rgba(60, 35, 20, 0.18), 0 4px 12px rgba(60, 35, 20, 0.08)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
      transitionDuration: {
        280: '280ms',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        typing: {
          '0%, 60%, 100%': { opacity: '0.35', transform: 'translateY(0)' },
          '30%': { opacity: '1', transform: 'translateY(-3px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.9' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { opacity: '0' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.3s ease-in-out infinite',
        typing: 'typing 1.2s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) infinite',
        pop: 'pop 300ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
