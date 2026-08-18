import Button from '../ui/Button'
import { closing, site } from '../../data/home'
import './ClosingCta.css'

/** Closing band: FAQ link, summary paragraph, booking CTA, Google rating. */
export default function ClosingCta() {
  return (
    <section className="section section--deep closing" aria-labelledby="closing-title">
      <div className="container container--narrow text-center">
        <h2 className="sr-only" id="closing-title">
          Start your health journey with My Brazilian Doctor
        </h2>

        <Button href="/faq" variant="light" className="closing__faq">
          {closing.ctaFaq}
        </Button>

        <p className="closing__body">{closing.body}</p>

        <Button href={site.bookingUrl} variant="primary" size="lg" external>
          {closing.cta}
        </Button>

        <a
          className="closing__reviews"
          href={site.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={closing.reviewsImage.src}
            srcSet={closing.reviewsImage.srcSet}
            sizes={closing.reviewsImage.sizes}
            alt={closing.reviewsImage.alt}
            width={closing.reviewsImage.width}
            height={closing.reviewsImage.height}
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
    </section>
  )
}
