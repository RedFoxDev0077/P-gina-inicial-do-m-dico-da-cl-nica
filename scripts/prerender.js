/**
 * Pre-render step.
 *
 * `vite build` alone ships an empty <div id="root">, which means the first
 * paint on a throttled mobile connection waits for the JavaScript bundle -
 * that is exactly what caps a React SPA's Lighthouse score in the 60-75 band.
 *
 * This script renders the route to HTML at build time and writes it into
 * dist/index.html, then inlines the stylesheet so the painted markup needs
 * zero blocking requests. The module script keeps loading normally and
 * hydrates the islands afterwards.
 *
 * The CSS comes from the SSR build, not the client build: only the SSR graph
 * contains every component, because the static sections are deliberately kept
 * out of the client bundle.
 */
import { readFile, writeFile, readdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const distSsr = path.join(root, 'dist-ssr')

const ROUTES = [{ url: '/', out: 'index.html' }]

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const { render } = await import(pathToFileURL(path.join(distSsr, 'entry-server.js')).href)

/** The complete stylesheet, emitted by the SSR build. */
async function readServerCss() {
  const assets = path.join(distSsr, 'assets')
  const files = (await readdir(assets)).filter((file) => file.endsWith('.css'))
  const sheets = await Promise.all(files.map((file) => readFile(path.join(assets, file), 'utf8')))
  return sheets.join('\n')
}

const css = await readServerCss()

for (const route of ROUTES) {
  const appHtml = render(route.url)

  const html = template
    // drop the client build's render-blocking stylesheet link...
    .replace(/<link rel="stylesheet"[^>]*>/g, '')
    // ...and inline the full sheet instead
    .replace('</head>', `<style>${css}</style></head>`)
    .replace('<!--app-html-->', appHtml)

  await writeFile(path.join(dist, route.out), html, 'utf8')

  const bytes = Buffer.byteLength(html, 'utf8')
  console.log(`prerendered ${route.url} -> dist/${route.out} (${(bytes / 1024).toFixed(1)} kB)`)
}

// the SSR bundle is a build artefact only - it must not be deployed
await rm(distSsr, { recursive: true, force: true })
