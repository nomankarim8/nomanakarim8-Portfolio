import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-resume-page',
      closeBundle() {
        copyFileSync(resolve('resume.html'), resolve('dist/resume.html'))
      },
    },
  ],
  base: '/nomanakarim8-Portfolio/',
})
