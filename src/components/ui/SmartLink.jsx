import { Link } from 'react-router-dom'
import { ROUTES } from '../../routes/registry'

/**
 * Renders a React Router <Link> for a route the app owns and a plain <a> for
 * everything else, so a link to a page that does not exist yet performs a
 * normal navigation instead of silently changing the URL.
 */
export default function SmartLink({ to, children, ...rest }) {
  if (ROUTES.includes(to)) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <a href={to} {...rest}>
      {children}
    </a>
  )
}
