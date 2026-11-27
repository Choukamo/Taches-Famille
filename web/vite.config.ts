import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sur GitHub Pages l'appli est servie sous /Taches-Famille/ ; à la racine sur Vercel
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : mode === 'production' ? '/Taches-Famille/' : '/',
}))
