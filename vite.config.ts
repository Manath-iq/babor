import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { directions } from './src/salon.ts'
import { pages } from './src/pages.ts'

// Real HTML entry points let GitHub Pages serve direct links and reloads.
function servicePages(): Plugin {
  return {
    name: 'service-pages',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace('<script type="module"', '<script blocking="render" type="module"')
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('Missing HTML entry point')
      const entries = [
        ...pages.map(page => ({ ...page, path: page.id, title: `${page.name} | BABOR Нижнекамск` })),
        ...directions.map(direction => ({ ...direction, path: `services/${direction.id}`, title: `${direction.name} — услуги и цены | BABOR Нижнекамск` })),
      ]
      for (const entry of entries) {
        const html = String(index.source)
          .replace(/<title>.*?<\/title>/, `<title>${entry.title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${entry.description}`)
          .replace(/\s*<link rel="preload" as="image"[^>]+>/, '')
        this.emitFile({ type: 'asset', fileName: `${entry.path}/index.html`, source: html })
      }
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/babor/' : '/',
  plugins: [react(), servicePages()],
}))
