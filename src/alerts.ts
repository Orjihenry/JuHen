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

export function applyPhoneValidity(field: HTMLInputElement) {
  const digits = field.value.replace(/\D/g, '')
  const local =
    digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits

  field.setCustomValidity(
    field.value.trim() === '' || local.length >= 10
      ? ''
      : 'Enter a phone number with at least 10 digits.',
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
