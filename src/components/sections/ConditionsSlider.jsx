import { useCallback, useEffect, useRef, useState } from 'react'
import SmartLink from '../ui/SmartLink'
import Card from '../ui/Card'
import SectionHeading from '../ui/SectionHeading'
import { conditions } from '../../data/home'
import './ConditionsSlider.css'

/**
 * Slider built on native CSS scroll-snap instead of a carousel library.
 *
 * Why: it renders as a plain scrollable list in the pre-rendered HTML, so it
 * is readable and swipeable before any JavaScript runs, and it adds zero KB to
 * the bundle. JavaScript only layers on the arrows, the dots and the
 * active-slide tracking.
 *
 * Accessibility: the scroll container is a labelled region, focusable with the
 * keyboard (WCAG 2.1.1 - a scrollable area must be reachable without a mouse)
 * and driven with the arrow / Home / End keys. The dots expose the current
 * slide through aria-current.
 */
export default function ConditionsSlider() {
  const viewportRef = useRef(null)
  const listRef = useRef(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const readPosition = useCallback(() => {
    const viewport = viewportRef.current
    const list = listRef.current
    if (!viewport || !list) return

    const viewportRect = viewport.getBoundingClientRect()
    const center = viewportRect.left + viewportRect.width / 2

    let closest = 0
    let smallest = Number.POSITIVE_INFINITY

    Array.from(list.children).forEach((slide, index) => {
      const rect = slide.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - center)
      if (distance < smallest) {
        smallest = distance
        closest = index
      }
    })

    setActive(closest)
    setAtStart(viewport.scrollLeft <= 2)
    setAtEnd(viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2)
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined

    readPosition()

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(readPosition)
    }

    viewport.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [readPosition])

  const goTo = useCallback((index) => {
    const viewport = viewportRef.current
    const slide = listRef.current?.children[index]
    if (!viewport || !slide) return

    const offset = slide.getBoundingClientRect().left - viewport.getBoundingClientRect().left
    viewport.scrollTo({ left: viewport.scrollLeft + offset, behavior: 'smooth' })
  }, [])

  const step = useCallback(
    (direction) => {
      goTo(Math.min(Math.max(active + direction, 0), conditions.items.length - 1))
    },
    [active, goTo],
  )

  const onKeyDown = (event) => {
    const actions = {
      ArrowRight: () => step(1),
      ArrowLeft: () => step(-1),
      Home: () => goTo(0),
      End: () => goTo(conditions.items.length - 1),
    }

    const action = actions[event.key]
    if (!action) return

    event.preventDefault()
    action()
  }

  return (
    <section className="section section--white slider" aria-labelledby="conditions-title">
      <div className="container">
        <SectionHeading
          id="conditions-title"
          eyebrow={conditions.eyebrow}
          title={conditions.title}
        />

        <div
          className="slider__viewport"
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={conditions.title}
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <ul className="slider__track" ref={listRef}>
            {conditions.items.map((item, index) => (
              <li
                className="slider__slide"
                key={item.id}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${conditions.items.length}: ${item.title}`}
              >
                <Card>
                  <h3 className="slider__title">{item.title}</h3>
                  <p className="slider__text">{item.text}</p>
                  <SmartLink className="slider__link" to={item.href}>
                    Learn more
                    <span aria-hidden="true"> &rarr;</span>
                    <span className="sr-only"> about {item.title}</span>
                  </SmartLink>
                </Card>
              </li>
            ))}
          </ul>
        </div>

        <div className="slider__controls">
          <button
            type="button"
            className="slider__arrow"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous conditions"
          >
            <span aria-hidden="true">&#8249;</span>
          </button>

          <ul className="slider__dots">
            {conditions.items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`slider__dot${index === active ? ' slider__dot--active' : ''}`}
                  onClick={() => goTo(index)}
                  aria-label={`Go to ${item.title}`}
                  aria-current={index === active ? 'true' : undefined}
                />
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="slider__arrow"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next conditions"
          >
            <span aria-hidden="true">&#8250;</span>
          </button>
        </div>
      </div>
    </section>
  )
}
