import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base — lavanda muy claro para que destaque el aurora
        background: '#F4F0FF',
        surface: '#FFFFFF',
        'surface-bright': '#FFFFFF',
        'surface-dim': '#E9E1FF',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#FAF7FF',
        'surface-container': '#F1ECFF',
        'surface-container-high': '#E7E0FF',
        'surface-container-highest': '#DCD3FF',
        'surface-variant': '#EDE6FF',

        // Texto
        'on-background': '#13111F',
        'on-surface': '#13111F',
        'on-surface-variant': '#4A4760',
        'inverse-surface': '#1A0F2E',
        'inverse-on-surface': '#F4F0FF',
        'inverse-primary': '#C7B7FF',

        // Primario: violeta vibrante
        primary: '#6D28D9',
        'on-primary': '#FFFFFF',
        'primary-container': '#7C3AED',
        'on-primary-container': '#F3EBFF',
        'primary-fixed': '#EDE0FF',
        'primary-fixed-dim': '#C7B7FF',
        'on-primary-fixed': '#1A0B3D',
        'on-primary-fixed-variant': '#4C1D95',

        // Secundario: magenta hot
        secondary: '#DB2777',
        'on-secondary': '#FFFFFF',
        'secondary-container': '#EC4899',
        'on-secondary-container': '#3B0A20',
        'secondary-fixed': '#FCE7F3',
        'secondary-fixed-dim': '#F9A8D4',
        'on-secondary-fixed': '#3B0A20',
        'on-secondary-fixed-variant': '#831843',

        // Terciario: cian eléctrico
        tertiary: '#0E7490',
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#22D3EE',
        'on-tertiary-container': '#062A35',
        'tertiary-fixed': '#CFFAFE',
        'tertiary-fixed-dim': '#67E8F9',
        'on-tertiary-fixed': '#062A35',
        'on-tertiary-fixed-variant': '#155E75',

        // Accents vibrantes para aurora / decoración
        'accent-violet': '#A78BFA',
        'accent-pink': '#F472B6',
        'accent-cyan': '#67E8F9',
        'accent-lime': '#BEF264',
        'accent-peach': '#FDBA74',
        'accent-sky': '#93C5FD',
        'accent-mint': '#86EFAC',
        'accent-lilac': '#DDD6FE',

        // Glass tokens (para usar con /N alpha)
        glass: '#FFFFFF',
        'glass-stroke': '#FFFFFF',
        'glass-dark': '#1A0F2E',

        // Estado / líneas
        error: '#E11D48',
        'on-error': '#FFFFFF',
        'error-container': '#FFE4E6',
        'on-error-container': '#5A0010',
        outline: '#8C84A8',
        'outline-variant': '#D9D2EC',
        'surface-tint': '#6D28D9',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        full: '9999px',
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(91, 33, 182, 0.18)',
        pop: '0 18px 50px -18px rgba(91, 33, 182, 0.45)',
        glass: '0 8px 32px 0 rgba(31, 18, 70, 0.18), inset 0 1px 0 0 rgba(255,255,255,0.55)',
        'glass-lg': '0 24px 60px -20px rgba(31, 18, 70, 0.35), inset 0 1px 0 0 rgba(255,255,255,0.6)',
        glow: '0 0 0 8px rgba(190, 242, 100, 0.35)',
        'glow-pink': '0 0 0 8px rgba(244, 114, 182, 0.35)',
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '64px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at 30% 20%, var(--tw-gradient-from), var(--tw-gradient-to))',
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      spacing: {
        lg: '24px',
        xxl: '80px',
        sm: '8px',
        md: '16px',
        xs: '4px',
        xl: '48px',
      },
      fontFamily: {
        'body-md': ['Manrope', 'sans-serif'],
        'label-caps': ['Manrope', 'sans-serif'],
        'body-lg': ['Manrope', 'sans-serif'],
        h3: ['"Bricolage Grotesque"', 'Plus Jakarta Sans', 'sans-serif'],
        h2: ['"Bricolage Grotesque"', 'Plus Jakarta Sans', 'sans-serif'],
        h1: ['"Bricolage Grotesque"', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Plus Jakarta Sans', 'sans-serif'],
      },
      fontSize: {
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-caps': ['12px', { lineHeight: '1.0', letterSpacing: '0.08em', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        h3: ['24px', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '700' }],
        h2: ['40px', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '700' }],
        h1: ['56px', { lineHeight: '1.0', letterSpacing: '-0.035em', fontWeight: '800' }],
      },
    },
  },
  plugins: [forms, containerQueries],
};
