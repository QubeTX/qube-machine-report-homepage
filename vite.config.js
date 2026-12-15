import { defineConfig } from 'vite'
import { pageMetadata, productHeroes } from './src/components/productHeroes.js'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, sep } from 'node:path'

function withHead(html, path) {
  const { title, url, names, properties } = pageMetadata(path)
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const tags = [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${escape(url)}">`,
    ...Object.entries(names).map(([key, value]) => `<meta name="${key}" content="${escape(value)}">`),
    ...Object.entries(properties).map(([key, value]) => `<meta property="${key}" content="${escape(value)}">`),
  ]
  return html.replace('<!-- marketing-head -->', () => tags.join('\n    '))
}

// Emit one small HTML entry per clean URL, sharing the same hashed JS and CSS.
const marketingPages = {
  name: 'marketing-pages',
  enforce: 'post',
  transformIndexHtml(html, { server, originalUrl }) {
    if (!server) return
    const path = new URL(originalUrl, 'http://localhost').pathname.replace(/\/$/, '') || '/'
    return withHead(html, Object.hasOwn(productHeroes, path) ? path : '/')
  },
  generateBundle(_, bundle) {
    const entry = bundle['index.html']
    const html = entry.source
    if (!html.includes('<!-- marketing-head -->')) this.error('Missing marketing head placeholder')
    for (const path of Object.keys(productHeroes)) {
      const source = withHead(html, path)
      if (path === '/') entry.source = source
      else this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source })
    }
  },
}

// Match the static host's directory-index resolution when previewing Blume
// alongside the marketing SPA. Unknown docs paths must not become the homepage.
const docsPreview = {
  name: 'docs-static-preview',
  configurePreviewServer(server) {
    const docsRoot = fileURLToPath(new URL('./dist/docs/', import.meta.url))
    server.middlewares.use((request, response, next) => {
      const url = new URL(request.url, 'http://localhost')
      const path = url.pathname.replace(/\/$/, '')
      if (Object.hasOwn(productHeroes, path)) {
        request.url = path + '.html' + url.search
        return next()
      }
      if (url.pathname !== '/docs' && !url.pathname.startsWith('/docs/')) return next()
      const relative = decodeURIComponent(url.pathname.slice('/docs'.length)).replace(/^\/+/, '')
      const candidate = resolve(docsRoot, relative, 'index.html')
      if (candidate.startsWith(docsRoot.replace(/[\\/]$/, '') + sep) && existsSync(candidate)) {
        request.url = url.pathname.replace(/\/$/, '') + '/index.html' + url.search
      } else if (!existsSync(resolve(docsRoot, relative))) {
        response.statusCode = 404
        response.end('Documentation page not found')
        return
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), marketingPages, docsPreview],
})
