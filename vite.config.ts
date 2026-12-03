import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { directions } from './src/salon.ts'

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
      for (const direction of directions) {
        const html = String(index.source)
          .replace(/<title>.*?<\/title>/, `<title>${direction.name} — услуги и цены | BABOR Нижнекамск</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${direction.description} BABOR, Нижнекамск, Чишмале, 17.`)
          .replace('images/portrait.webp', `images/${direction.image}.webp`)
        this.emitFile({ type: 'asset', fileName: `services/${direction.id}/index.html`, source: html })
      }
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/babor/' : '/',
  plugins: [react(), servicePages()],
}))
