import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Preload the Latin font files the home page paints with, so the first render
 * already uses Anton and Inter and nothing shifts when the fonts swap in.
 * Caveat is left out: it only appears on inner pages.
 */
const PRELOAD = [/anton-latin-400-normal/, /inter-latin-(400|500|600|700)-normal/];

function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        return Object.keys(ctx.bundle)
          .filter((f) => f.endsWith('.woff2') && PRELOAD.some((re) => re.test(f)))
          .map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadFonts()],
});
