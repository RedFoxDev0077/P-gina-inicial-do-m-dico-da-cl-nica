import { useEffect, useRef } from 'react'
import SmartLink from '../ui/SmartLink'
import Button from '../ui/Button'
import { nav, site } from '../../data/home'
import './MobileDrawer.css'

/**
 * Off-canvas navigation for the mobile and tablet breakpoints.
 * Closes on Escape and on backdrop click, moves focus into the panel when it
 * opens and returns it to the trigger when it closes, and locks body scroll.
 */
export default function MobileDrawer({ open, onClose }) {
  const panelRef = useRef(null)
  const lastFocused = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    lastFocused.current = document.activeElement
    const { body } = document
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'
    panelRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      body.style.overflow = previousOverflow
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus()
    }
  }, [open, onClose])

  return (
    <div className={`drawer${open ? ' drawer--open' : ''}`} aria-hidden={!open}>
      <button
        type="button"
        className="drawer__backdrop"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
      />

      <div
        className="drawer__panel"
        id="mobile-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        tabIndex={-1}
      >
        <div className="drawer__head">
          <span className="drawer__title">{site.name}</span>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Close menu">
            &#10005;
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className="drawer__list">
            {nav.map((item) => (
              <li key={item.label}>
                <SmartLink className="drawer__link" to={item.href} onClick={onClose}>
                  {item.label}
                </SmartLink>

                {item.children ? (
                  <ul className="drawer__sublist">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <SmartLink className="drawer__sublink" to={child.href} onClick={onClose}>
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

        <Button href={site.bookingUrl} variant="primary" external full className="drawer__cta">
          Book a consultation
        </Button>
      </div>
    </div>
  )
}
