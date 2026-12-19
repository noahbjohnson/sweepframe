import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        elbow: resolve(import.meta.dirname, 'elbow-spike.html'),
        frame: resolve(import.meta.dirname, 'frame.html'),
        elements: resolve(import.meta.dirname, 'elements.html'),
        react: resolve(import.meta.dirname, 'react.html'),
      },
    },
  },
});
