import './Field.css'

/**
 * Label + control + error message, wired together with aria-describedby /
 * aria-invalid so the booking form is usable with a screen reader.
 * Renders input, textarea or select from the same primitive.
 *
 * The id is derived from `idPrefix` + `name` rather than from useId(): this
 * component is inside a hydrated island, and useId() numbers elements by their
 * position in the React tree - which differs between the full-page server
 * render and the island's own client root, producing a hydration mismatch and
 * a label whose `for` no longer points at its input.
 */
export default function Field({
  label,
  name,
  idPrefix = '',
  type = 'text',
  as = 'input',
  value,
  onChange,
  onBlur,
  error,
  hint,
  required = false,
  options = [],
  ...rest
}) {
  const id = `${idPrefix}${name}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ')

  const shared = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy || undefined,
    className: `field__control${error ? ' field__control--error' : ''}`,
    ...rest,
  }

  return (
    <p className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {as === 'textarea' ? (
        <textarea rows={4} {...shared} />
      ) : as === 'select' ? (
        <select {...shared}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...shared} />
      )}

      {hint ? (
        <span className="field__hint" id={hintId}>
          {hint}
        </span>
      ) : null}

      {error ? (
        <span className="field__error" id={errorId}>
          {error}
        </span>
      ) : null}
    </p>
  )
}
