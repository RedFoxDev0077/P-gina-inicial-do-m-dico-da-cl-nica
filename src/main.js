import './styles/global.css'

/**
 * Client entry.
 *
 * The whole page is pre-rendered, so it is painted and readable before this
 * file runs. Only the four components that actually need JavaScript are
 * hydrated, each from its own chunk, one per idle period:
 *
 *   header  - the mobile drawer
 *   video   - the click-to-load facade
 *   booking - the form
 *   slider  - last, as promised: it is the heaviest of the four
 *
 * Everything else (hero, offers, articles, closing band, footer) is static
 * HTML that React never touches. React itself is behind the dynamic import
 * below, so it is not even downloaded until the page has gone quiet - which
 * is what keeps Total Blocking Time low on a throttled mobile CPU.
 */
const ORDER = ['header', 'video', 'booking', 'slider']

/** Set on the first real interaction: from then on, hydrate without waiting. */
let urgent = false

const waitForIdle = () =>
  new Promise((resolve) => {
    if (urgent) {
      resolve()
      return
    }

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => resolve(), { timeout: 2000 })
    } else {
      window.setTimeout(resolve, 200)
    }
  })

async function start() {
  await waitForIdle()

  const { hydrateIsland } = await import('./hydrate.jsx')

  for (const name of ORDER) {
    await hydrateIsland(name)
    await waitForIdle()
  }
}

const onFirstInteraction = () => {
  urgent = true
}

;['pointerdown', 'keydown', 'touchstart'].forEach((type) =>
  document.addEventListener(type, onFirstInteraction, { once: true, passive: true }),
)

start()
