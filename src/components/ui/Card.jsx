import './Card.css'

/** White surface used by the offer cards and the slider slides. */
export default function Card({ as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
