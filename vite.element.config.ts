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
    // Wix's Custom Element only loads ONE script URL - there's no way to
    // also load a separate .css file alongside it. This plugin injects
    // the built CSS as a <style> tag from inside the JS bundle itself, so
    // styling arrives with the script instead of needing a second request.
    cssInjectedByJsPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  define: {
    // React's internals reference process.env.NODE_ENV directly. In app
    // mode Vite replaces this automatically, but this separate
    // library-mode build needs it declared explicitly or the bundle
    // throws "process is not defined" the instant it loads in a browser.
    'process.env.NODE_ENV': JSON.stringify('production'),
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
        inlineDynamicImports: true,
      },
    },
  },
})