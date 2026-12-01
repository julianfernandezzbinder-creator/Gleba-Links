import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' hace que funcione tanto en un dominio propio (links.gleba.ar)
// como en https://usuario.github.io/nombre-del-repo/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
