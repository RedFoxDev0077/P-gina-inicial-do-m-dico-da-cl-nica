import SmartLink from '../ui/SmartLink'
import Stars from '../ui/Stars'
import { footer, site } from '../../data/home'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <img
            src="/images/logo-88.webp"
            srcSet="/images/logo-88.webp 88w, /images/logo-176.webp 176w"
            sizes="72px"
            alt={site.logoAlt}
            width="72"
            height="72"
            loading="lazy"
            decoding="async"
            className="footer__logo"
          />
          <p className="footer__headline">{footer.headline}</p>
          <p className="footer__rating">
            <Stars label={footer.rating} />
            <span>{footer.rating}</span>
          </p>
          <a
            className="footer__link"
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footer.reviewsLink}
          </a>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">{footer.contactLabel}</h2>
          <p className="footer__line">
            <span className="footer__label">{footer.whatsappLabel}</span>{' '}
            <a className="footer__link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
              {site.whatsapp}
            </a>
          </p>
          <p className="footer__line">
            <a className="footer__link" href={`https://${site.domain}`}>
              {site.domain}
            </a>
          </p>
          <p className="footer__line">
            <a className="footer__link" href={site.blogUrl}>
              {footer.blogLabel}
            </a>
          </p>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">Legal</h2>
          <p className="footer__line footer__legal">
            <SmartLink className="footer__link" to="/terms">
              {footer.terms}
            </SmartLink>
            <span aria-hidden="true"> | </span>
            <SmartLink className="footer__link" to="/privacy">
              {footer.privacy}
            </SmartLink>
          </p>
          <p className="footer__line">
            {footer.directorLabel} {site.technicalDirector} - {site.crm}
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <small>{site.copyright}</small>
      </div>
    </footer>
  )
}
