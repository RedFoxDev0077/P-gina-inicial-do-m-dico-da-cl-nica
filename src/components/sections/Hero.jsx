import Stars from '../ui/Stars'
import Button from '../ui/Button'
import { hero, site } from '../../data/home'
import './Hero.css'

/**
 * First fold. The image carries width/height and a matching preload in
 * index.html, so it paints without shifting the text next to it.
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            {hero.title}
          </h1>

          <p className="hero__intro">{hero.intro}</p>

          <p className="hero__rating">
            <Stars label={`Rated 5 out of 5 by ${hero.reviewsCount}`} />
            <span className="hero__rating-text">{hero.reviewsCount}</span>
          </p>

          <p className="hero__reviews">
            {hero.reviewsLinkPrefix}{' '}
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
              {hero.reviewsLinkLabel}
            </a>
          </p>

          <div className="hero__actions">
            <Button href={site.bookingUrl} variant="primary" size="lg" external>
              Book a consultation
            </Button>
            <Button href="#booking" variant="outline" size="lg" icon={false}>
              Request a slot
            </Button>
          </div>
        </div>

        <div className="hero__media">
          <img
            className="hero__image"
            src={hero.image.src}
            srcSet={hero.image.srcSet}
            sizes={hero.image.sizes}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
