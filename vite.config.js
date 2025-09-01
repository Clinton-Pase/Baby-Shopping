import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  // Remove the base path for Vercel deployment
  // Vercel handles routing automatically
  plugins: [react()],
  
  build: {
    outDir: 'dist',
    sourcemap: true,
    // Ensure assets are properly referenced
    assetsDir: 'assets',
    // Generate manifest for proper asset loading
    manifest: true
  },
  
  // Enable proper asset handling
  publicDir: 'public',
  
  // Ensure proper server configuration for SPA
  preview: {
    port: 3000,
    host: true
  }
})