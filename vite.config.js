import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { renderPage, writePages } from './scripts/pages.js'
import { projectAt } from './src/data/projects.js'
import react from '@vitejs/plugin-react'

// Exercise the same response policy in production-build browser tests.
const config = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url)))
const headers = Object.fromEntries(config.headers[0].headers.map(({ key, value }) => [key, value]))

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    { name: 'portfolio-pages', apply: 'build', closeBundle: writePages },
    {
      name: 'portfolio-dev',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const project = projectAt(req.url.split('?')[0])
          if (project) req.url = '/index.html?project=' + project.id
          next()
        })
      },
      transformIndexHtml(html, ctx) {
        const id = new URL(ctx.originalUrl || ctx.path, 'http://localhost').searchParams.get('project')
        return renderPage(html, projectAt('/work/' + id))
      },
    },
  ],
  preview: { headers },
})
