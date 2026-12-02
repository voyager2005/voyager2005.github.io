import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        blog: resolve(__dirname, 'blog.html'),
        experience: resolve(__dirname, 'experience.html'),
        research: resolve(__dirname, 'research.html'),
        resume: resolve(__dirname, 'resume.html'),
      },
    },
  },
})
