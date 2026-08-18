import './Stars.css'

/** Five-star rating mark used in the hero and footer. */
export default function Stars({ label, count = 5, className = '' }) {
  return (
    <span className={`stars ${className}`.trim()} role="img" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} className="stars__star" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M12 2.5l2.9 5.9 6.6.9-4.8 4.6 1.2 6.6-5.9-3.1-5.9 3.1 1.2-6.6L2.5 9.3l6.6-.9L12 2.5z"
          />
        </svg>
      ))}
    </span>
  )
}
