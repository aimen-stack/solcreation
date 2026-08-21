import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'



// Builds src/custom-element.tsx into a single self-contained script:
//   dist-element/solcreations-element.js
// Load that one URL in Wix's Custom Element source, tag name "solcreations-site".
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Without this, Vite emits the CSS as its own file (dist-element/*.css)
    // that Wix has no way to load - Custom Element only takes one script
    // URL. This injects the compiled CSS into the bundle itself, as a
    // <style> tag added at runtime, so the one script is truly self-contained.
    cssInjectedByJsPlugin(),
  ],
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
