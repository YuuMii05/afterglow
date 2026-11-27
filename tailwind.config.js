/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (primary)
        peach: '#FBE3D6',
        coral: { DEFAULT: '#E8735A', deep: '#B94E37' },
        lavender: '#EDE7F6',
        cream: '#FFF8F1',
        plum: { DEFAULT: '#3B2F3F', deep: '#2A2130' },
        // Atmospheric (glow / light only)
        atmo: {
          lavender: '#C8B8F2',
          ice: '#BCE9F5',
          pearl: '#F4F0FA',
          mauve: '#B9A6C5',
          pink: '#F5BFD2',
        },
        // Semantic tokens, driven by the active journey / night theme
        ink: v('--c-ink'),
        muted: v('--c-muted'),
        accent: v('--c-accent'),
        'on-accent': v('--c-on-accent'),
        surface: v('--c-surface'),
        'surface-strong': v('--c-surface-strong'),
        line: v('--c-line'),
        glow: v('--c-glow'),
        error: v('--c-error'),
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Body never smaller than 16px
        sm: ['0.9375rem', { lineHeight: '1.5' }],
        base: ['1.0625rem', { lineHeight: '1.7' }],
        lg: ['1.1875rem', { lineHeight: '1.65' }],
      },
      // Two radii only: soft (controls) and card (surfaces)
      borderRadius: {
        soft: '1rem',
        card: '1.75rem',
      },
      boxShadow: {
        glass:
          '0 10px 40px -12px rgb(var(--c-shadow) / 0.28), 0 0 30px -10px rgb(200 184 242 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.45)',
        lift: '0 18px 50px -16px rgb(var(--c-shadow) / 0.38), inset 0 1px 0 rgb(255 255 255 / 0.4)',
        glow: '0 0 0 1px rgb(var(--c-glow) / 0.35), 0 8px 30px -6px rgb(var(--c-glow) / 0.55)',
      },
      spacing: {
        18: '4.5rem',
      },
      transitionTimingFunction: {
        gentle: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
