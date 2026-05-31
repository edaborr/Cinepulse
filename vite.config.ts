import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Bu satır çok kritik

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- Bu fonksiyon burada çağrılmalı
  ],
})