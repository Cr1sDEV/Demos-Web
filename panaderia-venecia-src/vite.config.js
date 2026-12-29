import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  // El visor compartido en Barcelona debe usar la misma instancia de Three.
  resolve: { dedupe: ['three'] },
  server: { fs: { allow: ['..'] } },
  build: {
    outDir: '../panaderia-venecia',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
        },
      },
    },
  },
})
