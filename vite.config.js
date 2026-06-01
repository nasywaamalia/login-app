import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  preview: {
    host: '0.0.0.0',
    port: process.env.PORT,
    allowedHosts: ['login-app-t2w8.onrender.com']
  }
})