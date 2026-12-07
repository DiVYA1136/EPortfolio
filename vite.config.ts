import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Tailwind CSS v4 runs through its Vite plugin, so no tailwind.config or postcss.config is needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
