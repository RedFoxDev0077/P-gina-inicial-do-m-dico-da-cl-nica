import { Route, Routes } from 'react-router-dom'
import Island from './components/Island'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './routes/Home'
import './styles/global.css'

/**
 * React Router is wired up now with the Home Page as the only route, so the
 * remaining pages plug in later without touching the layout.
 *
 * The header is an island because of the mobile drawer; the footer is pure
 * markup and is never hydrated.
 */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Island name="header">
        <Header />
      </Island>

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
