import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'portable' && viteSingleFile()],
  build: {
    outDir: mode === 'portable' ? 'portable' : '../fuego-rosa',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (mode !== 'portable' && id.endsWith('/three/build/three.core.js')) return 'three-core'
        },
      },
    },
  },
}))
