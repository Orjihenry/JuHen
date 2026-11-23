import { errorFromResponse } from './alerts'

export type ContactRequestPayload = {
  website: string
  firstName: string
  lastName: string
  email: string
  phone: string
  message: string
  privacyConsent: boolean
}

export async function submitContact(payload: ContactRequestPayload) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    throw errorFromResponse(response, data)
  }

  if (
    !data ||
    typeof data !== 'object' ||
    !('ok' in data) ||
    data.ok !== true
  ) {
    throw new Error('Could not send message')
  }
}
