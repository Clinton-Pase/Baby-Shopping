import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
//import { resolve } from 'path'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  base: '/NEW-ONE/',
  plugins: [react()],
  
// Uncomment the following lines to enable the Vite development server
 // resolve: {
 // alias: {
   // '@': resolve(__dirname, 'src')
 // }
//},




// commenting out the server config to avoid issues with the Vite development server
//build: {
  //  outDir: 'dist',
    //sourcemap: true,
    //rollupOptions: {
      //input: {
    //    main: resolve(__dirname, 'index.html')
     // }
    }
  // }
)