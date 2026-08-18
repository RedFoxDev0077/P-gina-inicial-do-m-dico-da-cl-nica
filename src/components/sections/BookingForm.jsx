import { useRef, useState } from 'react'
import Field from '../ui/Field'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { createAppointment, ApiError } from '../../lib/api'
import { booking } from '../../data/home'
import './BookingForm.css'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  reason: booking.reasons[0],
  message: '',
}

/** Same rules the endpoint applies, so the client and the API never disagree. */
function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please tell us your name.'
  else if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'

  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'

  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.'
  else if (values.phone.replace(/\D/g, '').length < 8)
    errors.phone = 'Please include the country code, e.g. +55 11 95116-2764.'

  if (values.message.length > 600) errors.message = 'Please keep your message under 600 characters.'

  return errors
}

/**
 * Controlled booking form: validates on blur and on submit, shows per-field
 * errors, a submitting state and a success state, and POSTs to the REST
 * endpoint. Nothing is validated by the browser alone, so the messages stay
 * in English regardless of the visitor's locale.
 */
export default function BookingForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [formError, setFormError] = useState('')
  const abortRef = useRef(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (touched[name]) {
      setErrors(validate({ ...values, [name]: value }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, phone: true, message: true })

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFormError('Please review the highlighted fields.')
      return
    }

    setStatus('submitting')
    setFormError('')

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    try {
      await createAppointment(values, { signal: abortRef.current.signal })
      setStatus('success')
      setValues(EMPTY)
      setTouched({})
    } catch (error) {
      if (error?.name === 'AbortError') return

      setStatus('error')

      if (error instanceof ApiError) {
        setErrors((prev) => ({ ...prev, ...error.fields }))
        setFormError(error.message)
      } else {
        setFormError('Something went wrong. Please try again.')
      }
    }
  }

  const showError = (field) => (touched[field] ? errors[field] : undefined)

  return (
    <section className="section booking" id="booking" aria-labelledby="booking-title">
      <div className="container container--narrow">
        <SectionHeading
          id="booking-title"
          eyebrow={booking.eyebrow}
          title={booking.title}
          subtitle={booking.subtitle}
        />

        <div className="booking__panel">
          {status === 'success' ? (
            <div className="booking__success" role="status">
              <h3 className="booking__success-title">{booking.successTitle}</h3>
              <p className="booking__success-text">{booking.successText}</p>
              <Button variant="outline" icon={false} onClick={() => setStatus('idle')}>
                Send another request
              </Button>
            </div>
          ) : (
            <form className="booking__form" onSubmit={handleSubmit} noValidate>
              <div className="booking__row">
                <Field
                  label="Full name"
                  name="name"
                  idPrefix="booking-"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={showError('name')}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  idPrefix="booking-"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={showError('email')}
                  required
                />
              </div>

              <div className="booking__row">
                <Field
                  label="Phone (WhatsApp)"
                  name="phone"
                  idPrefix="booking-"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  hint="Include the country code."
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={showError('phone')}
                  required
                />
                <Field
                  label="Reason for the appointment"
                  name="reason"
                  idPrefix="booking-"
                  as="select"
                  options={booking.reasons}
                  value={values.reason}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>

              <Field
                label="How can we help?"
                name="message"
                idPrefix="booking-"
                as="textarea"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={showError('message')}
                hint="Optional - describe your symptoms and preferred time."
              />

              <div className="booking__actions">
                <Button type="submit" variant="primary" size="lg" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending...' : 'Request appointment'}
                </Button>

                <p className="booking__note">
                  We reply on WhatsApp. Your data is used only to arrange your consultation.
                </p>
              </div>

              <p className="booking__form-error" role="alert">
                {status === 'error' && formError ? formError : ''}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
