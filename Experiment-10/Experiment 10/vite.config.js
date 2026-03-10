import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'esbuild', // Minification is enabled by default, explicitly setting for clarity
    sourcemap: false, // Don't generate sourcemaps for production to save space
  }
})
