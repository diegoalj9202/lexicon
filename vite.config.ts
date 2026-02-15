import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      // This maps process.env.API_KEY in your code to the environment variable at build time
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  }
})