import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
<<<<<<< HEAD
import tailwindcss from '@tailwindcss/vite' 
=======
import tailwindcss from '@tailwindcss/vite'
>>>>>>> 6967bfc0a3bb45aa77748c4fc04d6bedf9f0d391

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
