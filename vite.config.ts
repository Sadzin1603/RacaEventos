import { build, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = path.dirname(fileURLToPath(import.meta.url))
const DIA = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' }).format(new Date())

/** Depois do build, grava o conteúdo da página dentro do index.html (Google e primeira tela mais rápida). */
function preRenderizar(): Plugin {
  return {
    name: 'raca-pre-renderizar',
    apply: (_, { command, isSsrBuild }) => command === 'build' && !isSsrBuild,
    async closeBundle() {
      const saida = path.join(raiz, 'node_modules/.raca-ssr')
      await build({ root: raiz, logLevel: 'warn', build: { ssr: 'src/servidor.tsx', outDir: saida, emptyOutDir: true, copyPublicDir: false } })
      const { renderizar } = await import(pathToFileURL(path.join(saida, 'servidor.js')).href)
      const pagina = path.join(raiz, 'dist/index.html')
      const html = await readFile(pagina, 'utf8')
      const comConteudo = html.replace('<div id="root"></div>', () => `<div id="root">${renderizar()}</div>`)
      if (comConteudo === html) throw new Error('index.html sem <div id="root"></div>')
      // CSS pequeno: vai dentro da página e poupa uma ida ao servidor
      const folha = comConteudo.match(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/)
      if (!folha) throw new Error('CSS não encontrado no index.html')
      const css = await readFile(path.join(raiz, 'dist', folha[1]), 'utf8')
      await writeFile(pagina, comConteudo.replace(folha[0], () => `<style>${css}</style>`))
      await rm(saida, { recursive: true, force: true })
    },
  }
}

// Vite config — https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const emitSourcemaps = mode === 'development'
  const port = parseInt(process.env.PORT || '8443')

  return {
    base: '/',
    define: { __DIA_DA_PUBLICACAO__: JSON.stringify(DIA) },
    build: {
      sourcemap: emitSourcemaps ? 'inline' : false,
      minify: !emitSourcemaps,
    },
    plugins: [react(), tailwindcss(), preRenderizar()],
    resolve: { alias: { '@': path.resolve(raiz, './src') } },
    server: { host: '0.0.0.0', port, strictPort: true },
    preview: { host: '0.0.0.0', port },
  }
})
