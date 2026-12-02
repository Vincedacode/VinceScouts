import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'charts', test: /node_modules[\\/]recharts[\\/]/, priority: 20, minSize: 0, maxSize: 350_000 },
            { name: 'vendor', test: /node_modules[\\/]/, priority: 10, minSize: 20_000, maxSize: 350_000 },
          ],
        },
      },
    },
  },
})
