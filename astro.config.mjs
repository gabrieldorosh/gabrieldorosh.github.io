// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { fileURLToPath } from 'node:url';

// https://astro.build/config
export default defineConfig({
  site: 'https://gabrieldorosh.com',
  output: 'static',
  // Served from this site, so pages don't wait for Google Fonts. Astro also sizes the
  // stand-in font to match, which stops text moving when the real one arrives.
  fonts: [
    {
      name: 'Archivo',
      cssVariable: '--font-archivo',
      provider: fontProviders.local(),
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        // One file holds every weight. Listing them keeps in-between weights, such as 650,
        // rounding up to the next one here, which is what the design was made with.
        variants: [
          { src: ['./src/assets/fonts/archivo-latin.woff2'], weight: 400, style: 'normal' },
          { src: ['./src/assets/fonts/archivo-latin.woff2'], weight: 500, style: 'normal' },
          { src: ['./src/assets/fonts/archivo-latin.woff2'], weight: 600, style: 'normal' },
          { src: ['./src/assets/fonts/archivo-latin.woff2'], weight: 700, style: 'normal' },
          { src: ['./src/assets/fonts/archivo-latin.woff2'], weight: 800, style: 'normal' },
        ],
      },
    },
    {
      name: 'Nanum Pen Script',
      cssVariable: '--font-pen',
      provider: fontProviders.local(),
      fallbacks: ['cursive'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: ['./src/assets/fonts/nanum-pen-script-latin.woff2'], weight: 400, style: 'normal' },
        ],
      },
    },
  ],
  vite: {
    resolve: {
      // Vite 8's Windows module runner currently evaluates a small number of
      // CommonJS dependencies as ESM. These wrappers keep them in Node's CJS
      // loader until the upstream regression is resolved.
      alias: {
        picomatch: fileURLToPath(
          new URL('./src/utils/picomatch-esm.mjs', import.meta.url),
        ),
        eventemitter3: fileURLToPath(
          new URL('./src/utils/eventemitter3-esm.mjs', import.meta.url),
        ),
        esbuild: fileURLToPath(
          new URL('./src/utils/esbuild-esm.mjs', import.meta.url),
        ),
      },
    },
  },
  redirects: {
    '/work': '/projects/',
    '/predictive-analysis': '/projects/predictive-analysis/',
    '/maidenhead-central': '/projects/maidenhead-central/',
    '/qr-code-generator': '/projects/qr-code-generator/',
    '/sudoku-solver': '/projects/sudoku-solver/',
  },
});
