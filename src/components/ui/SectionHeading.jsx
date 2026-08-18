import './SectionHeading.css'

/**
 * Eyebrow + title + optional subtitle, so every section headline keeps the
 * same rhythm without repeating the markup.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: Tag = 'h2',
  align = 'center',
  id,
}) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Tag className="section-heading__title" id={id}>
        {title}
      </Tag>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </header>
  )
}
