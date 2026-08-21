import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Builds src/custom-element.tsx into a single self-contained script:
//   dist-element/solcreations-element.js
// Load that one URL in Wix's Custom Element source, tag name "solcreations-site".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    outDir: 'dist-element',
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/custom-element.tsx'),
      name: 'SolCreationsElement',
      formats: ['iife'],
      fileName: () => 'solcreations-element.js',
    },
    rollupOptions: {
      output: {
        // Bundle everything (React, Framer Motion, GSAP, Lenis, etc.) into
        // the one file - Wix only lets you point Custom Element at a
        // single script URL, no separate chunk loading.
        inlineDynamicImports: true,
      },
    },
  },
})