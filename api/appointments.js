/**
 * Simulated appointment endpoint (Vercel Function).
 *
 * The production API does not exist yet, so this answers in exactly the shape
 * the real one is expected to use. When the real service is ready, point
 * VITE_API_BASE_URL at it and delete this file - no front-end change needed.
 *
 * POST /api/appointments
 *   201 { data: { id, status, name, email, phone, reason, message, createdAt } }
 *   422 { error: { message, fields } }
 *   405 { error: { message } }
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(body) {
  const fields = {}

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const phone = String(body.phone ?? '').trim()
  const message = String(body.message ?? '')

  if (name.length < 2) fields.name = 'Please enter your full name.'
  if (!EMAIL.test(email)) fields.email = 'Please enter a valid email address.'
  if (phone.replace(/\D/g, '').length < 8)
    fields.phone = 'Please include the country code, e.g. +55 11 95116-2764.'
  if (message.length > 600) fields.message = 'Please keep your message under 600 characters.'

  return { fields, clean: { name, email, phone, message } }
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: { message: 'Method not allowed.' } })
  }

  const body = typeof request.body === 'string' ? JSON.parse(request.body || '{}') : (request.body ?? {})
  const { fields, clean } = validate(body)

  if (Object.keys(fields).length > 0) {
    return response.status(422).json({
      error: { message: 'Please review the highlighted fields.', fields },
    })
  }

  const appointment = {
    id: `apt_${Math.random().toString(36).slice(2, 10)}`,
    status: 'pending',
    name: clean.name,
    email: clean.email,
    phone: clean.phone,
    reason: String(body.reason ?? 'Other'),
    message: clean.message,
    createdAt: new Date().toISOString(),
  }

  return response.status(201).json({ data: appointment })
}
