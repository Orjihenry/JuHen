import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ApiValidationError,
  applyPhoneValidity,
  formFieldName,
  showError,
  showSuccess,
} from '../alerts'
import { submitContact } from '../submitContact'

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  function clearFieldError(name: string) {
    setFieldErrors((current) => {
      if (!current[name]) {
        return current
      }

      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submitting) {
      return
    }

    const form = event.currentTarget
    const phone = form.elements.namedItem('phone')

    if (phone instanceof HTMLInputElement) {
      applyPhoneValidity(phone)
    }

    if (!form.reportValidity()) {
      return
    }

    const data = new FormData(form)

    setSubmitting(true)
    setFieldErrors({})

    try {
      await submitContact({
        website: honeypot,
        firstName: String(data.get('firstName') ?? ''),
        lastName: String(data.get('lastName') ?? ''),
        email: String(data.get('email') ?? ''),
        phone: String(data.get('phone') ?? ''),
        message: String(data.get('message') ?? ''),
        privacyConsent: data.get('privacyConsent') === 'on',
      })
      form.reset()
      setHoneypot('')
      await showSuccess(
        'Message sent',
        'Thanks — we received your message and will follow up shortly.',
      )
    } catch (error) {
      if (error instanceof ApiValidationError) {
        const nextErrors: Record<string, string> = {}

        for (const [key, message] of Object.entries(error.fields)) {
          const name = formFieldName(key)
          nextErrors[name] = message
          const field = form.elements.namedItem(name)

          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement
          ) {
            field.setCustomValidity(message)
          }
        }

        setFieldErrors(nextErrors)
        await showError('Please check the form', error.message)
        form.reportValidity()
      } else {
        await showError(
          'Message not sent',
          'We could not send your message. Please try again or call us.',
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          First name *
          <input
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            aria-invalid={fieldErrors.firstName ? true : undefined}
            onInput={() => clearFieldError('firstName')}
          />
          {fieldErrors.firstName ? (
            <span className="form-error">{fieldErrors.firstName}</span>
          ) : null}
        </label>
        <label>
          Last name *
          <input
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            aria-invalid={fieldErrors.lastName ? true : undefined}
            onInput={() => clearFieldError('lastName')}
          />
          {fieldErrors.lastName ? (
            <span className="form-error">{fieldErrors.lastName}</span>
          ) : null}
        </label>
      </div>
      <div className="form-row">
        <label>
          Email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={fieldErrors.email ? true : undefined}
            onInput={() => clearFieldError('email')}
          />
          {fieldErrors.email ? (
            <span className="form-error">{fieldErrors.email}</span>
          ) : null}
        </label>
        <label>
          Phone *
          <input
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={fieldErrors.phone ? true : undefined}
            onInput={(event) => {
              event.currentTarget.setCustomValidity('')
              clearFieldError('phone')
            }}
          />
          {fieldErrors.phone ? (
            <span className="form-error">{fieldErrors.phone}</span>
          ) : null}
        </label>
      </div>
      <label>
        Message *
        <textarea
          name="message"
          required
          autoComplete="off"
          aria-invalid={fieldErrors.message ? true : undefined}
          onInput={() => clearFieldError('message')}
        />
        {fieldErrors.message ? (
          <span className="form-error">{fieldErrors.message}</span>
        ) : null}
      </label>
      <label className="visually-hidden" aria-hidden="true">
        Company website
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </label>
      <label className="form-consent">
        <input
          name="privacyConsent"
          type="checkbox"
          required
          aria-invalid={fieldErrors.privacyConsent ? true : undefined}
          onChange={(event) => {
            event.currentTarget.setCustomValidity('')
            clearFieldError('privacyConsent')
          }}
        />
        <span>
          I agree that JuHen can use my name, phone, and email to reply to this
          message.{' '}
          <Link to="/privacy">Privacy policy</Link>
          {fieldErrors.privacyConsent ? (
            <span className="form-error">{fieldErrors.privacyConsent}</span>
          ) : null}
        </span>
      </label>
      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
