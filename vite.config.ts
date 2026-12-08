import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Node globals used below (the project doesn't ship @types/node)
declare const process: { env: Record<string, string | undefined>; cwd(): string };

export default defineConfig(({ mode }) => {
  // The mobile project sets VITE_MOBILE_ONLY=true in its .env; it installs under its own name
  const mobileOnly = loadEnv(mode, process.cwd()).VITE_MOBILE_ONLY === 'true';
  const name = mobileOnly ? 'Afterglow Mobile' : 'Afterglow';
  // GitHub Pages serves the site from /afterglow/; locally it stays at /
  const base = process.env.BASE_PATH ?? '/';

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          name,
          short_name: name,
          description: 'A gentle, private companion after childbirth or pregnancy loss.',
          lang: 'en',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: mobileOnly ? 'portrait' : 'any',
          theme_color: '#F8F4F0',
          background_color: '#F8F4F0',
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // Everything is local, so the whole app works offline after the first visit
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
          navigateFallback: `${base}index.html`,
          // The 3D scene chunk is large; still cache it so the orb works offline too
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        },
      }),
    ],
    test: {
      include: ['tests/**/*.test.ts'],
      environment: 'node',
    },
  };
});
