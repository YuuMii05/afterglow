/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette
        lavender: '#C8B6E2',
        lilac: '#A98CC3',
        blush: '#F3CBDD',
        pearl: '#F8F4F0',
        plum: { DEFAULT: '#624A72', deep: '#3F2E4B', night: '#221A29' },
        // Soft tints of the palette for large surfaces
        tint: { lavender: '#EFE6F5', blush: '#F8E3EC' },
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
          '0 10px 40px -12px rgb(var(--c-shadow) / 0.28), 0 0 30px -10px rgb(200 182 226 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.45)',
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
