import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { hugoSourceFiles } from './vite.hugo-sources'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'import.meta.env.VITE_GITHUB_PAGES': JSON.stringify('1') },
  server: { fs: { allow: hugoSourceFiles } },
})
