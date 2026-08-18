/**
 * REST client for the appointment endpoint.
 *
 * The real API does not exist yet, so `api/appointments.js` ships a simulated
 * endpoint that answers in the shape the real one is expected to use:
 *
 *   201 { data: { id, status, name, email, phone, reason, message, createdAt } }
 *   422 { error: { message, fields: { <field>: <message> } } }
 *
 * Swapping to the production API is a matter of pointing VITE_API_BASE_URL at
 * it - no component changes.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export class ApiError extends Error {
  constructor(message, { status = 0, fields = {} } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

export async function createAppointment(payload, { signal } = {}) {
  let response

  try {
    response = await fetch(`${BASE_URL}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal,
    })
  } catch (cause) {
    if (cause?.name === 'AbortError') throw cause
    throw new ApiError('We could not reach the server. Please check your connection and try again.')
  }

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(
      body?.error?.message ?? 'We could not send your request. Please try again.',
      { status: response.status, fields: body?.error?.fields ?? {} },
    )
  }

  return body?.data ?? null
}
