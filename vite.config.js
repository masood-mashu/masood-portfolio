import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Exercise the same response policy in production-build browser tests.
const config = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url)))
const headers = Object.fromEntries(config.headers[0].headers.map(({ key, value }) => [key, value]))

export default defineConfig({
  plugins: [react()],
  preview: { headers },
})
