import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** Al editar locales/*.json, recarga la página entera (HMR de JSON no basta). */
function reloadLocalesPlugin() {
  return {
    name: 'reload-locales',
    handleHotUpdate({ file, server }) {
      if (file.replace(/\\/g, '/').includes('/locales/') && file.endsWith('.json')) {
        server.ws.send({ type: 'full-reload', path: '*' })
        return []
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), reloadLocalesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
