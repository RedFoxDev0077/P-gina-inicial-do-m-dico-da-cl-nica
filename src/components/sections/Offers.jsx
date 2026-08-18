import Card from '../ui/Card'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { offers, site } from '../../data/home'
import './Offers.css'

/** "My Brazilian Doctor offers:" - three icon cards, one per service pillar. */
export default function Offers() {
  return (
    <section className="section section--white offers" aria-labelledby="offers-title">
      <div className="container">
        <SectionHeading id="offers-title" eyebrow={offers.eyebrow} title={offers.title} />

        <ul className="offers__grid">
          {offers.items.map((item) => (
            <li key={item.id} className="offers__item">
              <Card>
                <img
                  className="offers__icon"
                  src={item.image.src}
                  srcSet={item.image.srcSet}
                  sizes="180px"
                  alt={item.image.alt}
                  width="180"
                  height="90"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="offers__title">{item.title}</h3>
                <p className="offers__text">{item.text}</p>
              </Card>
            </li>
          ))}
        </ul>

        <div className="offers__cta">
          <Button href={site.bookingUrl} variant="primary" size="lg" external>
            {offers.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
