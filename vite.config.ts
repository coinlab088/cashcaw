import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  /** GitHub Pages 项目页：https://<org>.github.io/cashcaw/ */
  base: command === 'serve' ? '/' : '/cashcaw/',
  plugins: [react()],
}))
