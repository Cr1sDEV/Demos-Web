import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: '../almendra-san-javier',
    emptyOutDir: false,
    assetsDir: 'dist',
    sourcemap: false,
  },
});
