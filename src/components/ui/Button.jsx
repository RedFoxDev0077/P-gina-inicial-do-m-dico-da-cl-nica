import './Button.css'

/**
 * Single button primitive used by every CTA on the page.
 * Renders an <a> when `href` is given, a <button> otherwise, so the markup
 * always matches the semantics instead of styling one to look like the other.
 */
export default function Button({
  as,
  href,
  variant = 'primary',
  size = 'md',
  full = false,
  external = false,
  icon = true,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    full ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" focusable="false">
            <path
              fill="currentColor"
              d="M12 2.5l2.9 5.9 6.6.9-4.8 4.6 1.2 6.6-5.9-3.1-5.9 3.1 1.2-6.6L2.5 9.3l6.6-.9L12 2.5z"
            />
          </svg>
        </span>
      )}
      <span className="btn__label">{children}</span>
    </>
  )

  const Tag = as || (href ? 'a' : 'button')

  if (Tag === 'a') {
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <Tag className={classes} type={Tag === 'button' ? rest.type || 'button' : undefined} {...rest}>
      {content}
    </Tag>
  )
}
