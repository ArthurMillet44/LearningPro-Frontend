import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'

export default defineConfig(({mode }) => {
  // Charge les variables d'environnement
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    define: {
      // Expose la variable d'environnement API_BASE_URL
      'import.meta.env.API_BASE_URL': JSON.stringify(env.API_BASE_URL),
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      exclude: ['node_modules', 'dist', '.idea', '.git', '.cache', 'api-develop/**/*'],
      css: false,
    },
  }
})
