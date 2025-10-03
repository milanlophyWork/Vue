import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  /* server : {
    port : 3000,
  } 
    // Changing default port 5173 to 3000 */
})
