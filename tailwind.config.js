/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#212D57',
          50: '#F5F6FA',
          100: '#EBEDF5',
          200: '#D6DAEB',
          300: '#C1C6E1',
          400: '#9CA0C9',
          500: '#777AB1',
          600: '#525599',
          700: '#212D57',
          800: '#1A2244',
          900: '#131731',
          950: '#0B0E1A',
          light: '#2A3A6F',
          dark: '#1A2244',
          deep: '#161F3D', // pie de página y capas oscuras
        },
        secondary: {
          DEFAULT: '#EB602B',
          50: '#FEF2ED',
          100: '#FDE6DB',
          200: '#FBCDB7',
          300: '#F9B493',
          400: '#F78B6F',
          500: '#EB602B',
          600: '#C94D22',
          700: '#A73A19',
          800: '#852710',
          900: '#631407',
          950: '#320A04',
          light: '#F07A4D',
          dark: '#D4501F', // hover de botones naranjas
        },
        // Sistema de color de marca (60-30-10)
        surface: '#F4F6FA', // fondo de secciones claras alternas
        ink: '#1A2238', // texto principal
        muted: '#5B6478', // texto secundario
        line: '#E3E7EF', // bordes
        neutral: {
          0: '#FFFFFF',
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
          950: '#030712',
        },
        success: {
          DEFAULT: '#10B981',
          light: '#34D399',
          dark: '#059669',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#F87171',
          dark: '#DC2626',
        },
        info: {
          DEFAULT: '#3B82F6',
          light: '#60A5FA',
          dark: '#2563EB',
        },
      },
      fontFamily: {
        sans: ['Mulish', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.05em' }],
        sm: ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.025em' }],
        base: ['1rem', { lineHeight: '1.5rem', letterSpacing: '0em' }],
        lg: ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.025em' }],
        xl: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.025em' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.025em' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.025em' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.025em' }],
        '5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        black: '900',
      },
      spacing: {
        128: '32rem',
        144: '36rem',
        160: '40rem',
        176: '44rem',
        192: '48rem',
        208: '52rem',
        224: '56rem',
        240: '60rem',
        256: '64rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'primary-sm': '0 2px 8px rgba(33, 45, 87, 0.15)',
        'primary-md': '0 4px 16px rgba(33, 45, 87, 0.2)',
        'primary-lg': '0 8px 32px rgba(33, 45, 87, 0.25)',
        'secondary-sm': '0 2px 8px rgba(235, 96, 43, 0.15)',
        'secondary-md': '0 4px 16px rgba(235, 96, 43, 0.2)',
        'secondary-lg': '0 8px 32px rgba(235, 96, 43, 0.25)',
      },
      transitionDuration: {
        '100': '100ms',
        '300': '300ms',
        '500': '500ms',
      },
      transitionTimingFunction: {
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'bounce': 'bounce 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      zIndex: {
        dropdown: 1000,
        sticky: 1020,
        fixed: 1030,
        modalBackdrop: 1040,
        modal: 1050,
        popover: 1060,
        tooltip: 1070,
      },
    },
  },
  plugins: [],
}
