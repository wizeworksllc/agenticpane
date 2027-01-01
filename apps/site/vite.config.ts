import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { foot, legalLinks, top } from './partials.ts';

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'partials',
      transformIndexHtml: {
        order: 'pre',
        handler: (html: string) =>
          html.replace('<!--top-->', top).replace('<!--foot-->', foot).replace('<!--legal-links-->', legalLinks),
      },
    },
  ],
  server: { port: 4180 },
  build: {
    // A strict browser rule on the live site allows no code or fonts inside the page itself.
    assetsInlineLimit: 0,
    rollupOptions: { input: ['index.html', '404.html', ...['terms', 'privacy', 'security', 'support', 'licenses'].map((p) => `${p}/index.html`)] },
  },
});
