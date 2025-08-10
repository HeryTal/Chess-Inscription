import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'cookie': 'cookie-es',
      'buffer': 'buffer/',
      'stream': 'stream-browserify',
      'crypto': 'crypto-browserify',
      'util': 'util/',
      'process': 'process/browser'
    }
  },
  optimizeDeps: {
    // ✅ Supprime totalement `disabled` et ne mets PAS `set-cookie-parser` ici
    include: [
      'cookie',
      'buffer',
      'process',
      'util'
    ],
    exclude: ['pg', 'pg-native'] // ✅ ne PAS inclure 'set-cookie-parser' ici
  },
  define: {
    'process.env': {},
    global: {}
  }
})
