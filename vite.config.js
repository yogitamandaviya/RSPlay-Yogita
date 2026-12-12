import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    preprocessorOptions: {
      // Hide Sass deprecation warnings coming from Bootstrap's own source files
      scss: { quietDeps: true },
    },
  },
})
