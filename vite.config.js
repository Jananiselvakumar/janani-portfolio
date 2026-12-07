import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub repository name: janani-portfolio
export default defineConfig({
  plugins: [react()],
  base: '/janani-portfolio/',
})