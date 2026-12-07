import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: {
        accueil: resolve(import.meta.dirname, 'index.html'),
        recherche: resolve(import.meta.dirname, 'search.html'),
        film: resolve(import.meta.dirname, 'movie.html'),
      },
    },
  },
});