import path from "path" // <--- 1. Thêm dòng này
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {              // <--- 2. Thêm cả cụm resolve này
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})