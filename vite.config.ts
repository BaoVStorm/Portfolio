import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// SEO tags in index.html use %PROFILE_TITLE%, filled from the generated public profile
// (cv-generator: node scripts/sync-public-profile.mjs) so the page title matches the CVs and LinkedIn.
const profileFile = path.resolve(import.meta.dirname, './src/shared/config/publicProfile.json')
const publicProfileHtml = (): Plugin => ({
  name: 'public-profile-html',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => {
      const profile = JSON.parse(fs.readFileSync(profileFile, 'utf8'))
      return html.replaceAll('%PROFILE_TITLE%', profile.title)
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  base: '/Portfolio/',
  plugins: [publicProfileHtml(), react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
