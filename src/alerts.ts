import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

const popup = {
  customClass: {
    popup: 'juhen-alert',
    confirmButton: 'btn btn-primary',
    title: 'juhen-alert-title',
    htmlContainer: 'juhen-alert-text',
  },
  buttonsStyling: false,
}

export function showSuccess(title: string, text: string) {
  return Swal.fire({
    ...popup,
    icon: 'success',
    title,
    text,
    confirmButtonText: 'OK',
  })
}

export function showError(title: string, text: string) {
  return Swal.fire({
    ...popup,
    icon: 'error',
    title,
    text,
    confirmButtonText: 'OK',
  })
}

export class ApiValidationError extends Error {
  readonly fields: Record<string, string>

  constructor(message: string, fields: Record<string, string>) {
    super(message)
    this.name = 'ApiValidationError'
    this.fields = fields
  }
}

export function formFieldName(apiKey: string) {
  return apiKey.includes('.') ? apiKey.slice(apiKey.lastIndexOf('.') + 1) : apiKey
}

export function errorFromResponse(response: Response, data: unknown) {
  if (response.status !== 422 || !data || typeof data !== 'object') {
    return new Error('Request failed')
  }

  const bag =
    'errors' in data && data.errors && typeof data.errors === 'object'
      ? (data.errors as Record<string, unknown>)
      : {}
  const fields: Record<string, string> = {}

  for (const [key, value] of Object.entries(bag)) {
    const message = Array.isArray(value) ? value[0] : value

    if (typeof message === 'string' && message.trim()) {
      fields[key] = message
    }
  }

  const fallback =
    'message' in data && typeof data.message === 'string' && data.message.trim()
      ? data.message
      : 'Please check the highlighted fields.'

  return new ApiValidationError(Object.values(fields).join(' ') || fallback, fields)
}

/** North American number: 10 digits, optional leading 1/+1, separators allowed. */
export const PHONE_PATTERN =
  /^(?:\+?1[\s.-]*)?(?:\(\d{3}\)|\d{3})[\s.-]*\d{3}[\s.-]*\d{4}$/

export function applyPhoneValidity(field: HTMLInputElement) {
  field.setCustomValidity(
    field.value.trim() === '' || PHONE_PATTERN.test(field.value.trim())
      ? ''
      : 'Enter a 10-digit phone number, like 709-555-1234.',
  )
}

export function applyPostalValidity(field: HTMLInputElement) {
  field.setCustomValidity(
    field.value.trim() === '' ||
      /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(field.value.trim())
      ? ''
      : 'Enter a Canadian postal code, like A1A 1A1.',
  )
}
