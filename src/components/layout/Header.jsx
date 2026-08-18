import { useState } from 'react'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'
import MobileDrawer from './MobileDrawer'
import { nav, site } from '../../data/home'
import './Header.css'

/**
 * The reference header is a single navy band (#1c3a80) holding the logo,
 * the tagline, the navigation and the booking CTA. Below 1025px the nav
 * collapses into a hamburger drawer, matching the reference behaviour.
 */
export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__bar">
          <SmartLink className="header__logo" to="/" aria-label={`${site.name} - home`}>
            <img
              src="/images/logo-88.webp"
              srcSet="/images/logo-88.webp 88w, /images/logo-176.webp 176w"
              sizes="(max-width: 767px) 56px, 88px"
              alt={site.logoAlt}
              width="88"
              height="88"
              fetchPriority="high"
              decoding="async"
            />
          </SmartLink>

          <p className="header__tagline">{site.tagline}</p>

          <button
            type="button"
            className="header__burger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <span className="header__burger-slice" />
            <span className="header__burger-slice" />
            <span className="header__burger-slice" />
          </button>
        </div>

        <nav className="header__nav" aria-label="Main">
          <ul className="header__nav-list">
            {nav.map((item) => (
              <li className="header__nav-item" key={item.label}>
                <SmartLink className="header__nav-link" to={item.href}>
                  {item.label}
                  {item.children ? (
                    <span className="header__caret" aria-hidden="true">
                      &#9662;
                    </span>
                  ) : null}
                </SmartLink>

                {item.children ? (
                  <ul className="header__submenu">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <SmartLink className="header__submenu-link" to={child.href}>
                          {child.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__cta">
          <Button href={site.bookingUrl} variant="light" external>
            Book a consultation
          </Button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  )
}
