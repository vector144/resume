import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { guidePages } from './guides/plugin'

export default defineConfig({
  plugins: [react(), guidePages()],
})
