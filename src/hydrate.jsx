import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

/**
 * The React half of the client. It is imported dynamically by main.js, so
 * React itself is only downloaded and parsed once the page is idle - never
 * on the path to the first paint.
 */
const ISLANDS = {
  header: () => import('./components/layout/Header'),
  video: () => import('./components/sections/VideoSection'),
  booking: () => import('./components/sections/BookingForm'),
  slider: () => import('./components/sections/ConditionsSlider'),
}

export async function hydrateIsland(name) {
  const container = document.querySelector(`[data-island="${name}"]`)
  if (!container || !ISLANDS[name]) return

  const { default: Component } = await ISLANDS[name]()

  hydrateRoot(
    container,
    <StrictMode>
      <BrowserRouter>
        <Component />
      </BrowserRouter>
    </StrictMode>,
  )
}
