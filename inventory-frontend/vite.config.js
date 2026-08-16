import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy /api requests to the Spring Boot backend
      // This avoids CORS issues since the request comes from the same origin
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  define: {
    // When using the proxy, set base URL to empty string (same origin)
    // This makes axios call /api/transfers instead of http://localhost:8080/api/transfers
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify(''),
  },
})
