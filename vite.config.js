import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Serves api/appointments.js during `vite dev` and `vite preview`, so the
 * booking form talks to the same simulated endpoint locally that it uses in
 * production on Vercel.
 */
function mockApi() {
  const adapt = (res) => {
    res.status = (code) => {
      res.statusCode = code
      return res
    }
    res.json = (payload) => {
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(payload))
      return res
    }
    return res
  }

  const middleware = async (req, res, next) => {
    if (!req.url?.startsWith('/api/appointments')) return next()

    const chunks = []
    for await (const chunk of req) chunks.push(chunk)

    const { default: handler } = await import('./api/appointments.js')

    req.body = Buffer.concat(chunks).toString('utf8')
    await handler(req, adapt(res))
  }

  return {
    name: 'mock-api',
    // block bodies on purpose: a value returned from these hooks is treated
    // by Vite as a post-middleware hook, and the connect app is callable
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

/**
 * Pre-renders the page during `vite dev` too, the same way scripts/prerender.js
 * does for the build. Without this, dev would serve an empty root and the
 * islands would have nothing to hydrate - dev and production would behave
 * differently, which is exactly the kind of gap that hides bugs until deploy.
 */
function devPrerender() {
  return {
    name: 'dev-prerender',
    apply: 'serve',
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (!ctx.server) return html

        const { render } = await ctx.server.ssrLoadModule('/src/entry-server.jsx')
        return html.replace('<!--app-html-->', render(ctx.originalUrl || '/'))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), mockApi(), devPrerender()],
  build: {
    target: 'es2020',
    cssCodeSplit: false, // one small CSS file -> inlined by the prerender step
    cssMinify: true, // also applies to the SSR build, whose CSS is the one inlined
    assetsInlineLimit: 0,
    reportCompressedSize: false,
  },
  server: { port: 5173, open: false },
  preview: { port: 4173 },
})
