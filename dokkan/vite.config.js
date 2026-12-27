import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()], 




  // إعداداتك الحالية

  server: {
    proxy: {
      "/api": {
        target: "https://nofert.net",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});


