import { useState, type FormEvent } from 'react'
import { showError, showSuccess } from '../alerts'
import { submitContact } from '../submitContact'

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submitting) {
      return
    }

    const form = event.currentTarget

    if (!form.reportValidity()) {
      return
    }

    const data = new FormData(form)

    setSubmitting(true)

    try {
      await submitContact({
        website: honeypot,
        firstName: String(data.get('firstName') ?? ''),
        lastName: String(data.get('lastName') ?? ''),
        email: String(data.get('email') ?? ''),
        phone: String(data.get('phone') ?? ''),
        message: String(data.get('message') ?? ''),
      })
      form.reset()
      setHoneypot('')
      await showSuccess(
        'Message sent',
        'Thanks — we received your message and will follow up shortly.',
      )
    } catch {
      await showError(
        'Message not sent',
        'We could not send your message. Please try again or call us.',
      )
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
          />
        </label>
        <label>
          Last name *
          <input
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email *
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Phone *
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
      </div>
      <label>
        Message *
        <textarea name="message" required autoComplete="off" />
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
      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
